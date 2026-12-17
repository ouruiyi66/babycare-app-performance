// Build-time only: materialize Figma reference components as framework-free DOM.
const fs=require('fs'),path=require('path'),vm=require('vm');
const esbuild=require('/private/tmp/babycare-monitor-build/node_modules/esbuild');
const root=__dirname,used=new Set(),voids=new Set(['img','input','br','hr','meta','link']);
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function jsx(tag,props,...children){props=props||{};if(typeof tag==='function')return tag({...props,children});return{tag,props,children:children.flat(Infinity).filter(x=>x!==false&&x!==true&&x!=null)};}
const Fragment=(p)=>p.children;
function render(node){
 if(Array.isArray(node))return node.map(render).join('');if(typeof node!=='object')return escape(node);
 const {tag,props,children}=node,attrs=[],style={...props.style};
 for(const token of (props.className||'').split(/\s+/).filter(Boolean)){
  used.add(token);
  if(token==='mask-no-repeat')style.maskRepeat='no-repeat';else if(token==='mask-no-clip')style.maskClip='no-clip';else if(token==='mask-alpha')style.maskMode='alpha';else if(token==='mask-intersect')style.maskComposite='intersect';else if(token.startsWith('mask-position-['))style.maskPosition=token.slice(15,-1).replaceAll('_',' ');else if(token.startsWith('mask-size-['))style.maskSize=token.slice(11,-1).replaceAll('_',' ');
 }
 for(const [key,value]of Object.entries(props)){
  if(['children','style','key','ref'].includes(key)||value==null||value===false)continue;
  if(key.startsWith('on'))continue;
  const name=key==='className'?'class':key==='htmlFor'?'for':key;
  attrs.push(`${name}="${escape(value===true?'true':value)}"`);
 }
 const unitless=new Set(['opacity','zIndex','fontWeight','lineHeight','flex','flexGrow','flexShrink','order','aspectRatio']);
 const styleText=Object.entries(style).map(([k,v])=>`${k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())}:${typeof v==='number'&&v!==0&&!unitless.has(k)?v+'px':v}`).join(';');
 if(styleText)attrs.push(`style="${escape(styleText)}"`);
 return `<${tag} ${attrs.join(' ')}>${voids.has(tag)?'':children.map(render).join('')+`</${tag}>`}`;
}
(async()=>{
 const pages={};
 for(const file of fs.readdirSync(path.join(root,'design-source','monitor')).filter(x=>x.endsWith('.tsx'))){
  const source=fs.readFileSync(path.join(root,'design-source','monitor',file),'utf8').replace(/const assetPathPrefix = "[^"]+";/,'const assetPathPrefix = "assets/monitor";');
  const code=esbuild.transformSync(source,{loader:'tsx',format:'cjs',jsxFactory:'jsx',jsxFragment:'Fragment'}).code;
  const module={exports:{}};vm.runInNewContext(code,{module,exports:module.exports,jsx,Fragment},{timeout:2000});
  pages[file.replace('.tsx','').replace('-',':')]=render(module.exports.default());
 }
 fs.writeFileSync(path.join(root,'monitor-templates.json'),JSON.stringify(pages));
 fs.writeFileSync(path.join(root,'monitor-templates.js'),'export default '+JSON.stringify(pages)+';');
 const {createGenerator}=await import('/private/tmp/babycare-monitor-build/node_modules/@unocss/core/dist/index.mjs');
 const {default:presetWind3}=await import('/private/tmp/babycare-monitor-build/node_modules/@unocss/preset-wind3/dist/index.mjs');
 const uno=await createGenerator({presets:[presetWind3()],postprocess:obj=>{obj.selector='.monitor-page '+obj.selector;}});
 const result=await uno.generate(used);
 const css=result.css.replaceAll('*,::before,::after','.monitor-page,.monitor-page *,.monitor-page::before,.monitor-page::after,.monitor-page *::before,.monitor-page *::after').replaceAll('::backdrop{','.monitor-page::backdrop{');
 fs.writeFileSync(path.join(root,'monitor-generated.css'),css);
 const missing=[...used].filter(x=>!result.matched.has(x)&&!x.startsWith('mask-'));
 fs.writeFileSync(path.join(root,'monitor-build-report.json'),JSON.stringify({pages:Object.keys(pages),classes:used.size,unmatched:missing},null,2));
 console.log(JSON.stringify({pages:Object.keys(pages).length,classes:used.size,unmatched:missing}));
})();
