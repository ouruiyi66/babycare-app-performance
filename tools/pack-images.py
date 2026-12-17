"""Build smaller, content-addressed copies of prototype artwork. Keep originals for editing."""
import hashlib, io, json, os, re, subprocess
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1]
os.chdir(root)
base=Path(os.environ.get('BABYCARE_SOURCE',root))
out=Path('assets/fast')
out.mkdir(exist_ok=True)
index={s.split('\t')[1]:s.split()[1] for s in subprocess.check_output(['git','ls-files','-s']).decode().splitlines()}
def original(name):
    p=Path(name)
    if not p.exists():
        p=base/name
        data=p.read_bytes()
        assert hashlib.sha1(b'blob %d\0'%len(data)+data).hexdigest()==index[name],name
    return p
mapping={}
def output(name,data):
    key=hashlib.sha256(data).hexdigest()[:14]
    path=out/(key+'.webp')
    path.write_bytes(data)
    mapping[name]=str(path)
def encode(name,im,quality,**kwargs):
    b=io.BytesIO()
    im.save(b,format='WEBP',quality=quality,method=5,**kwargs)
    if len(b.getvalue())<original(name).stat().st_size:output(name,b.getvalue())
texts='\n'.join(f.read_text() for f in [*Path().glob('*.js'),*Path().glob('*.css'),Path('tools/main.html'),Path('tools/entry.html'),Path('onboarding/app.js')])
names=set(re.findall(r'[A-Za-z0-9_.-]+\.(?:png|webp|jpg|jpeg)',texts,re.I))
for name in index:
    if name.startswith("assets/fast/"):continue
    if not name.startswith(('assets/','onboarding/assets/')):continue
    tilt='seat-tilt-recline/' in name
    if Path(name).name not in names and 'seat-raw-' not in name and not tilt:continue
    if not name.endswith(('.png','.webp')) or 'motion' in name or 'wave-24' in name or 'animation/' in name:continue
    p=original(name)
    if p.stat().st_size<19000:continue
    im=Image.open(p)
    if im.format=='JPEG' or getattr(im,'is_animated',False):continue
    if tilt:pass
    elif '/monitor/' in name and name.endswith('.webp'):im.thumbnail((828,828),Image.Resampling.LANCZOS)
    elif name.endswith(('3fb59.webp','714b7.webp','53f2e.webp','55cd5.webp','cat-welcome-transparent.webp','de35f.webp')):im.thumbnail((900,900),Image.Resampling.LANCZOS)
    elif name.endswith('84f49.lossless.webp'):im.thumbnail((900,1950),Image.Resampling.LANCZOS)
    elif 'seat-raw-' in name:im.thumbnail((1250,1550),Image.Resampling.LANCZOS)
    elif name.endswith(('8522b.png','1dabe.png','f1d20.png')):im.thumbnail((380,380),Image.Resampling.LANCZOS)
    else:im.thumbnail((1450,1800),Image.Resampling.LANCZOS)
    encode(name,im,92 if 'card-' in name or '84f49' in name else 87)
def animate(name,w,q,source=None):
    if os.environ.get('KEEP_ANIMATION'):
        mapping[name]=json.loads(Path('tools/images.json').read_text())[name]
        return
    a=Image.open(original(source or name))
    size=(w, round(a.height*w/a.width))
    frames=[];dur=[]
    for i in range(a.n_frames):
        a.seek(i);a.load()
        frames.append(a.convert('RGBA').resize(size,Image.Resampling.LANCZOS))
        # Quantize only transparency on the fur edge. Retain every source frame and timestamp.
        if 'cat-' in name:
            frame=frames[-1]
            frame.putalpha(frame.getchannel('A').point([round(x/17)*17 for x in range(256)]))
        dur.append(a.info['duration'])
    encode(name,frames[0],q,save_all=True,append_images=frames[1:],duration=dur,loop=a.info.get('loop',0),minimize_size=True)
animate('onboarding/assets/intro-animation.webp',540,83)
animate('assets/cat-welcome-wave-24fps.webp',340,68)
for n in range(5):animate('assets/cat-pet-motion-v4-%d.webp'%n,268,64)
# Inline a small first-paint fallback for the critical illustrations. Same crop and alpha.
import base64
previews={}
for name in ['3c783.png','0cbeb.png','cat-new-avatar.png','updated-ai-background.jpg','monitor/144845cade9e597a.webp','monitor/bad975af0df0b587.png','monitor/bf0112c5a7f89c21.png','monitor/3447d62c403d678c.webp','monitor/b1ee11d4e2cba0a2.webp','monitor/f76b79ce1d1c2381.png','5250f.png','34e02.png','monitor/d3b36a66034059ca.png','8522b.png','1dabe.png','f1d20.png','97e11.png','828cb.png','seat-837060903.png','cat-upgrade-transparent.lossless.webp','0cd6e.lossless.webp','714b7.webp','3fb59.webp','53f2e.webp','55cd5.webp','4fdce.lossless.webp','400e9.lossless.webp','cat-welcome-transparent.webp','de35f.webp','cat-new-main.png','91b8e.png','monitor/db8d9277f5aec4a5.webp','seat-raw-3a9f052ba751cd244572c22fe52186e2db717432.png']:
    im=Image.open(original('assets/'+name))
    im.thumbnail((170,170),Image.Resampling.LANCZOS)
    b=io.BytesIO()
    im.save(b,format='WEBP',quality=72,method=5)
    previews['assets/'+name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
Path('tools/previews.json').write_text(json.dumps(previews,indent=1)+'\n')
for f,v in mapping.items():
    if 'webp' in f: print(f,original(f).stat().st_size,Path(v).stat().st_size)
print(len(mapping),sum(original(f).stat().st_size for f in mapping),sum(Path(v).stat().st_size for v in set(mapping.values())))
# Keep vector text/geometry while reducing the original multi-megapixel thumbnails inside the rows.
for kind in ['template','recommend']:
    for device in ['cat','monitor']:
        name='assets/scene-'+kind+'-'+device+'.svg'
        def shrink(match):
            im=Image.open(io.BytesIO(base64.b64decode(match.group(1))))
            im.thumbnail((300,300),Image.Resampling.LANCZOS)
            buf=io.BytesIO()
            im.save(buf,format='PNG',optimize=True)
            return 'data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
        data=re.sub(r'data:image/png;base64,([a-zA-Z0-9+/=]+)',shrink,original(name).read_text()).encode()
        assert len(data)<original(name).stat().st_size
        path=out/(hashlib.sha256(data).hexdigest()[:14]+'.svg')
        path.write_bytes(data)
        mapping[name]=str(path)
Path('tools/images.json').write_text(json.dumps(mapping,sort_keys=True,indent=2)+'\n')
