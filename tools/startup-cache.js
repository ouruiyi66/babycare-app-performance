function startupMedia(root) {
  const entries = /* media manifest */[];
  const items = entries.map(([path, bytes, revision]) => {
    const url = new URL(path, root);
    const key = new URL(url);
    key.searchParams.set('art-revision', revision);
    return {url: url.href, key: key.href, bytes};
  });
  return {items, name: 'babycare-startup-' + root.pathname};
}
