#!/bin/bash
set -euo pipefail
case "$ROVER" in mars2020|msl) ;; *) exit 2;; esac
ref="refs/heads/mars-depth-$ROVER"
state=$(mktemp -d "$RUNNER_TEMP/navcam.XXXXXX")
export GIT_INDEX_FILE="$state/publish.index"
export GIT_AUTHOR_NAME="Mars Atlas" GIT_COMMITTER_NAME="Mars Atlas"
export GIT_AUTHOR_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
export GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
# Separate index. Only tree contents from an existing data branch, never claw.
parents=()
if git ls-remote --exit-code --heads origin "$ref" >/dev/null; then
    git fetch --no-tags --filter=blob:none --depth=1 origin "$ref"
    parent=$(git rev-parse --verify 'FETCH_HEAD^{commit}')
    test "$(git cat-file -s "$parent:index.json")" -lt 3000000
    git show "$parent:index.json" > "$state/index.json"
    git -c core.sparseCheckout=false read-tree "$parent"
    parents=(-p "$parent")
else
    code=$?
    if [ "$code" -ne 2 ]; then exit "$code"; fi
    git read-tree --empty
fi
remember() {
    local path="$1" blob
    blob=$(git hash-object -w -- "$state/$path")
    git update-index --add --cacheinfo "100644,$blob,$path"
}
shopt -s nullglob
deadline=$((SECONDS+1240))
for batch in {1..18}; do
    if [ "$SECONDS" -gt "$deadline" ]; then break; fi
    limit=24
    if [ "$batch" = 1 ]; then limit=2; fi
    before=$(git hash-object --stdin </dev/null)
    if [ -f "$state/index.json" ]; then before=$(git hash-object "$state/index.json"); fi
    python3 -B .github/mars-depth/produce.py "$ROVER" "$state" --limit "$limit" --seconds 105
    test -s "$state/index.json"
    if [ "$(git hash-object "$state/index.json")" = "$before" ]; then break; fi
    remember index.json
    for asset in "$state"/*.ms3; do
        name=$(basename "$asset")
        [[ "$name" =~ ^[0-9a-f]{64}\.ms3$ ]]
        test "$(sha256sum "$asset"|cut -d' ' -f1).ms3" = "$name"
        remember "$name"
        mv "$asset" "$asset.sent"
    done
    tree=$(git write-tree)
    test -z "$(git ls-tree --name-only "$tree" | grep -vE '^(index\.json|[0-9a-f]{64}\.ms3)$' || true)"
    commit=$(git commit-tree "$tree" "${parents[@]}" -m "Add verified $ROVER stereo stations [skip ci]")
    git push origin "$commit:$ref"
    parents=(-p "$commit")
    echo "::notice::Checkpoint saved on $ref"
done
