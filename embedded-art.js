// The mobile builder supplies a small, feature-local icon table. Source previews
// without the builder still use the original asset paths.
const icons=typeof __MOBILE_ICONS__==='undefined'?{}:__MOBILE_ICONS__;
const urls=new Map();
export function artwork(url){
  if(!icons[url])return url;
  if(!urls.has(url))urls.set(url,URL.createObjectURL(new Blob([icons[url]],{type:'image/svg+xml'})));
  return urls.get(url);
}
export function withIcons(html){
  return html.replace(/assets\/[\w./-]+\.svg\b/g,artwork);
}
