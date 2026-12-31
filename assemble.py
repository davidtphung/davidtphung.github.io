from pathlib import Path
import json, subprocess,zipfile,hashlib,collections,csv,io,os
W=Path.cwd()
root=Path.cwd()
root.mkdir(exist_ok=True)
os.chdir('release')
tree='76c145e64c58a06c4e5dd13e502dce5eddb2633a'
def git(*a):return subprocess.check_output(['git','--no-lazy-fetch',*a])
assert git('rev-parse','HEAD:apollo-atlas').decode().strip()==tree
sw=git('show',tree+':sw.js').decode()
inv=json.JSONDecoder().raw_decode(sw.split('const inventory=')[1])[0]
assert len(inv['info'])==7373
paths={}
for l in git('ls-tree','-r',tree).decode().splitlines():
 data,n=l.split('\t')
 mode,t,h=data.split()
 assert mode in ('100644','100755') and t=='blob' and '..' not in Path(n).parts and not n.startswith('/')
 paths[n]=h
expect={n:(b,sha) for n,b,sha in inv['info']}
assert set(paths)-set(expect)=={'sw.js','mission/sw.js'} and len(paths)==7375 and set(expect)<=set(paths)
proc=subprocess.Popen(['git','--no-lazy-fetch','cat-file','--batch'],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
idx={n:i for i,(n,*_) in enumerate(inv['info'])}
by=collections.defaultdict(list)
for key,ix in {**inv['groups'],'core':inv['shell']}.items():
 for i in ix:by[i].append(key)
out=root/'Moon-Atlas-offline.zip'
outcsv=io.StringIO()
c=csv.writer(outcsv)
c.writerow(['path','bytes','sha256','git_blob','packs','published_url','release_source','status','rights'])
base='https://sere.davidtphung.com/apollo-atlas/'
commit='65e1e46dd997702eff74a783f4c9123ac36f32e8'
raw='https://raw.githubusercontent.com/davidtphung/davidtphung.github.io/'+commit+'/apollo-atlas/'
from urllib.parse import quote
def put(z,name,b):
 a=zipfile.ZipInfo(name,(2026,12,31,18,0,0));a.external_attr=0o100644<<16
 z.writestr(a,b,compress_type=zipfile.ZIP_STORED if name.endswith(('.webp','.jpg','.mp3','.png','.mp4','.m4a','.gz','.woff2')) else zipfile.ZIP_DEFLATED,compresslevel=5)
sums={}
with zipfile.ZipFile(out,'w') as z:
 for n,h in paths.items():
  proc.stdin.write(h.encode()+b'\n');proc.stdin.flush()
  sha1,kind,nbytes=proc.stdout.readline().split()
  b=proc.stdout.read(int(nbytes))
  assert proc.stdout.read(1)==b'\n' and sha1.decode()==h and kind==b'blob'
  assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==h,n
  sha=hashlib.sha256(b).hexdigest()
  if n in expect:assert expect[n]==(len(b),sha),n
  sums['apollo-atlas/'+n]=sha
  c.writerow([n,len(b),sha,h,' '.join(by.get(idx.get(n),['service-worker'])),base+quote(n),raw+quote(n),'VERIFIED','Published Atlas file. See included credits, licenses and individual records.'])
  put(z,'apollo-atlas/'+n,b)
 proc.stdin.close();assert proc.wait()==0
 put(z,'SHA256SUMS.txt',''.join(v+'  '+k+'\n' for k,v in sums.items()).encode())
 put(z,'START.txt',"""MOON ATLAS   /   NLT143 RESEARCH
Built by @davidtphung   https://x.com/davidtphung
Release b206ba6a6d768d  |  65e1e46dd997702eff74a783f4c9123ac36f32e8

Extract the entire ZIP. From this folder, start a local static web server.
    python3 -m http.server 8080 --bind 127.0.0.1
On Windows use py -m http.server 8080 --bind 127.0.0.1
Open http://127.0.0.1:8080/apollo-atlas/gps.html in a WebGL 2 browser.
The photo library is at http://127.0.0.1:8080/apollo-atlas/photos.html
Opening the HTML by double-clicking prevents the browser from reading datasets.
The app needs its regular file names and .gz files served without extra decompression.

VERIFIED  7,375 files copied from the public apollo-atlas/ release tree.
SHA256SUMS.txt covers all 7,375. Run shasum -a 256 -c SHA256SUMS.txt to check.
Includes hosted editions, panoramas, mission datasets, models and media.
Original JPEG providers, source links, streaming services and external resources require internet access.
14,177 scan entries refer to remotely stored originals. Catalog sizes include archive overhead.
Read the credit and license files within each collection before reusing assets.
This copy confers no new rights. Reconstructions and time estimates are marked in the Atlas.
""".encode())
with zipfile.ZipFile(out) as z:
 assert len(z.namelist())==7377
 for k,v in sums.items():assert hashlib.sha256(z.read(k)).hexdigest()==v
(root/'files.csv').write_text(outcsv.getvalue())
with open(out,'rb') as f: sha=hashlib.file_digest(f,'sha256').hexdigest()
(W/'Offline-SHA256.txt').write_text(sha+'  '+out.name+'\n')
print('PASS',len(paths),out.stat().st_size,sha)
