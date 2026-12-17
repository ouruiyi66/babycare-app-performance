"""Verify the mobile build, startup artwork and route hints."""
from pathlib import Path
import hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[1]
main=(root/'index.html').read_bytes()
entry=(root/'onboarding/index.html').read_text()
assert hashlib.sha256(main).hexdigest()[:14] in entry,'Rebuild the mobile entry with npm run mobile'
chunks=set(re.findall(rb'import\("\./(release/[^"]+\.js)"\)',main))
assert len(chunks)==6, chunks
for name in [*set(json.loads((root/'tools/images.json').read_text()).values()),*(f.decode() for f in chunks)]:
    path=root/name
    assert hashlib.sha256(path.read_bytes()).hexdigest()[:14] in path.name, name
tracked=set(subprocess.check_output(["git","ls-files"],cwd=root).decode().splitlines())
for f in re.findall(r"'([\w/.-]+\.(?:png|svg|webp))'",(root/'route-preload.js').read_text()):
    assert 'assets/'+f in tracked,f
manifest=(root/'startup-media.js').read_text()
assert manifest in entry and manifest.encode() in main, 'Rebuild both entries after changing startup media'
items=json.loads(re.search(r'const entries = (.+);',manifest).group(1))
assert items and len({url for url,_,_ in items})==len(items)
for url,size,revision in items:
    data=(root/url.split('?')[0]).read_bytes()
    assert len(data)==size and hashlib.sha256(data).hexdigest()[:14]==revision,url
assert 'waitForArtwork' not in (root/'app.js').read_text()
print('Mobile entry, hashed images, route hints and feature bundles verified.')
