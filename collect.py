import csv, json, hashlib, zipfile, subprocess, io, pathlib, os, sys, gzip
from collections import Counter
ref='11ebb4ee043715aefbba6aeec8a61746fad67fa7'
data=json.load(gzip.open('models.json.gz'))
assert len(data)==137 and sum(x['bytes']for x in data)==1045455775
files={r['id'].removeprefix('NASA-3D/'):r for r in data}
assert len(files)==137
root=pathlib.Path('NASA')
if '--paths' in sys.argv:
 for p in sorted(set(pathlib.Path(k).parent.as_posix() for k in files)):print(p)
 sys.exit()
assert subprocess.check_output(['git','rev-parse','HEAD'],cwd=root).decode().strip()==ref
assets=io.StringIO()
w=csv.writer(assets)
w.writerow(['path','bytes','sha256','git_blob','NASA_source','status','credit','usage'])
digest={}
out=pathlib.Path('NASA-Moon-assets.zip')
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
 for path,r in files.items():
  fp=root/path
  assert fp.is_file() and fp.resolve().is_relative_to(root.resolve()) and not fp.is_symlink(),path
  b=fp.read_bytes()
  assert len(b)==r['bytes']
  assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==r['sha'],path
  if path.endswith('.stl'):assert b[:5].lower()==b'solid' or 84+50*int.from_bytes(b[80:84],'little')==len(b),path
  if path.endswith('.glb'):assert b[:4]==b'glTF' and len(b)==int.from_bytes(b[8:12],'little'),path
  if path.endswith('.tif'):assert b[:4] in [b'II*\x00',b'MM\x00*'],path
  sha=hashlib.sha256(b).hexdigest()
  digest[path]=sha
  w.writerow([path,len(b),sha,r['sha'],r['source'],'VERIFIED','NASA / NASA 3D Resources · contributors in README.md',r['media_policy']])
  z.writestr(path,b)
 for path in ['README.md','3D Printing/Space Launch System (SLS)/readme.txt']:
  b=(root/path).read_bytes()
  digest[path]=hashlib.sha256(b).hexdigest()
  z.writestr(path,b)
 z.writestr('NASA-sources.csv',assets.getvalue())
 z.writestr('SHA256SUMS.txt',''.join(v+'  '+k+'\n' for k,v in digest.items()))
 z.writestr('CREDITS.txt',f"""Moon Atlas    /    NLT143 RESEARCH
Source and credit    NASA and the contributors named in README.md
https://github.com/nasa/NASA-3D-Resources/tree/{ref}
NASA describes these assets as free and without copyright. Follow the NASA media guidelines.
https://www.nasa.gov/nasa-brand-center/images-and-media/
NASA logos and identifiers have additional restrictions. No endorsement is implied.
137 unchanged public files selected for lunar research. NASA-sources.csv gives each file's
origin, byte length, Git object ID, checksum and usage link. Institutional credits and author
instructions are preserved. STL files represent printable geometry. Do not infer geodetic
accuracy or use them for navigation. No camera pose or elevation accuracy is implied.
""")
with zipfile.ZipFile(out)as z:
 assert z.testzip() is None
 for k,v in digest.items():assert hashlib.sha256(z.read(k)).hexdigest()==v
with open(out,'rb')as f:sha=hashlib.file_digest(f,'sha256').hexdigest()
pathlib.Path('NASA-SHA256.txt').write_text(sha+'  '+out.name+'\n')
print('VERIFIED 137',out.stat().st_size,sha,Counter(pathlib.Path(n).suffix for n in files))
