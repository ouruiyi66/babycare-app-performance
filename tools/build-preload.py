"""CI check for the mobile build. Never turn route hints into a whole-site queue."""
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
assert 'waitForArtwork' not in (root/'app.js').read_text()
print('Mobile entry, hashed images, route hints and feature bundles verified.')
