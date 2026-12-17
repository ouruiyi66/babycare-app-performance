// Run after changes to prototype source. Generated HTML is the existing Pages entry.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),esbuild=require('esbuild');
process.chdir(path.resolve(__dirname,'..'));
const read=f=>fs.readFileSync(f,'utf8'),write=(f,s)=>fs.writeFileSync(f,s),hash=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,14);
const map=JSON.parse(read('tools/images.json'));
const fallback=process.env.BABYCARE_SOURCE||'.';
const file=name=>fs.existsSync(name)?name:path.join(fallback,name);
const inline=name=>{
 const mime={png:'image/png',svg:'image/svg+xml',webp:'image/webp'}[name.split('.').pop()];
 return 'data:'+mime+';base64,'+fs.readFileSync(file(name)).toString('base64');
};
const release='release';
fs.mkdirSync(release,{recursive:true});
const keys=Object.keys(map).filter(k=>!k.startsWith('onboarding/')).map(k=>k.slice(7));
const escape=s=>s.replaceAll('.', '\\.');
const pattern=new RegExp('(?<![\\w.-])('+keys.map(escape).join('|')+')(?![\\w.-])','g');
function optimize(s){
 return s.replaceAll('onboarding/assets/intro-animation.webp',map['onboarding/assets/intro-animation.webp'])
  .replaceAll('onboarding/assets/intro-animation-poster.png',map['onboarding/assets/intro-animation-poster.png'])
  .replace(pattern,name=>map['assets/'+name].slice(7));
}
const css=names=>names.map(n=>read(n+'.css')).join('\n');
const boot=(markup,style,js)=>markup.replace('/* css */',()=>style).replace('/* boot */',()=>js.replace(/<\/script/gi,'<\\/script'));
const chunks={};
function bundle(name,core=false){
 const seatFiles=Object.keys(map).filter(k=>k.startsWith('assets/seat-raw-'));
 let source=read(name+'.js');
 if(name==='cat-details')source=source.replace("/* cat upgrade artwork */'cat-upgrade-user.png'",JSON.stringify(inline('assets/cat-upgrade-user.png')));
 if(name==='channel'){
  // Keep these small device images available when a scene picker or action card first appears.
  const images=[
   'channel-1937051174.png','channel-607092972.png','channel-44852290.png',
   'channel-1867881357.png','channel--1329919857.png','updated-device-cat.png',
  ].map(image=>'assets/'+image);
  source=source.replace('/* scene device artwork */{}',JSON.stringify(Object.fromEntries(
   images.map(image=>[image,inline(map[image]||image)])
  )));
 }
 if(name==='seat-details'){
  source=source.replace('/* seat artwork */{}',JSON.stringify(Object.fromEntries(seatFiles.map(k=>[k.slice(16,-4),map[k]]))))
   .replace('/* tilt artwork */[]',JSON.stringify(Array.from({length:31},(_,i)=>map['assets/seat-tilt-recline/'+String(i+1).padStart(3,'0')+'.png'])));
 }
 const result=esbuild.buildSync({stdin:{contents:source,resolveDir:process.cwd(),sourcefile:name+'.js'},bundle:true,format:'esm',target:'safari15',minify:true,write:false,
  external:core?Object.keys(chunks).map(n=>'./'+n+'.js'):[]});
 let code=optimize(result.outputFiles[0].text);
 for(const [n,url] of Object.entries(chunks))code=code.replaceAll('import("./'+n+'.js")','import("./'+url+'")');
 // SVGs are text. Keep a single compressed copy per module rather than
 // repeating it in each Figma template or making dozens of small HTTP requests.
 const names=new Set([...code.matchAll(/assets\/[\w./-]+\.svg\b/g)].map(m=>m[0]));
 if(core)for(const m of code.matchAll(/["'`]([\w.-]+\.svg)["'`]/g))names.add('assets/'+m[1]);
 if(name==='cat-details')for(let i=0;i<=5;i++)names.add('assets/cat-bubble-'+i+'.svg');
 const icons={};
 // Include the monitor's 50x9 watermark in the first video frame.
 const firstFrame='assets/monitor/ec0a4c6c2cb8128c.svg';
 for(const n of names)if(!n.startsWith('assets/fast/')&&fs.existsSync(file(n))&&fs.statSync(file(n)).size<=(n===firstFrame?16000:9500))icons[n]=read(file(n));
 return 'const __MOBILE_ICONS__='+JSON.stringify(icons)+';\n'+code;
}
for(const name of ['monitor-pages','seat-details','cat-details','assistant','profile','channel']){
 const js=bundle(name);
 const url=release+'/'+name+'-'+hash(js)+'.js';write(url,js);chunks[name]=url;
}
const worker="if('serviceWorker'in navigator)navigator.serviceWorker.register('SW_PATH',{updateViaCache:'none'}).catch(()=>{});";
let style=optimize(css(['styles','hotspot-hints','binding','tabs','detail-generated','cat-details','seat-details','monitor-generated','monitor-pages','channel','assistant-generated','assistant','profile-generated','profile']));
style=style.replace(/url\(['"]?(assets\/(?:home-figma\/(?:new-background|header-add|header-notice|label-cat)\.svg|fast\/[\da-f]+\.webp))['"]?\)/g,(m,f)=>'url('+inline(f)+')');
// The preview is painted behind the image only until the full asset is decoded.
const previews=JSON.parse(read('tools/previews.json'));
for(const [name,data] of Object.entries(previews)){
 const src=map[name]||name;
 style+='\nimg[src="'+src+'"]:not(.art-ready){background-image:url('+data+');background-size:100% 100%;background-repeat:no-repeat;background-position:center}';
}
style=style.replace(/url\(['"]?(assets\/[\w./-]+\.svg)['"]?\)/g,(m,n)=>fs.existsSync(file(n))&&fs.statSync(file(n)).size<22000?'url('+inline(n)+')':m);
let main=optimize(read('tools/main.html'));
main=main.replace(/src="(assets\/[\w.-]+\.(?:svg|png))"/g,(m,n)=>fs.statSync(file(n)).size<20000?'src="'+inline(n)+'"':m);
for(const name of ['assets/3c783.png','onboarding/assets/intro-animation-poster.png'])main=main.replaceAll(map[name],inline(map[name]));
main=boot(main,style,bundle('app',true)+'\n'+read('preview-shortcuts.js')+worker.replace('SW_PATH','./sw.js'));
const compiled = [main,...Object.values(chunks).map(read)].join('\n');
const media = require('./startup-media.cjs')(map,compiled);
const startupCache = read('tools/startup-cache.js').replace('/* media manifest */[]',JSON.stringify(media));
write('startup-media.js',startupCache);
function addStartup(markup,root) {
 const code = startupCache + '\n' + read('tools/startup-loader.js').replace('/* project root */',root);
 return markup.replace('<body>',()=>'<body>'+read('tools/startup-loader.html')+'<script>'+code+'</script>');
}
main=addStartup(main,'./');
write('index.html',main);
const version=hash(main);
function entryAssets(s){
 return s.replace(/assets\/[\w.-]+\.(?:png|svg|webp)/g,name=>{
  const n=map['onboarding/'+name]||'onboarding/'+name;
  if(name.endsWith('intro-animation.webp'))return '../'+n;
  return inline(n);
 });
}
let entry=entryAssets(read('tools/entry.html'));
let script=entryAssets(read('onboarding/app.js')).replace('BUILD_ID',version)+'\n;'+read('onboarding/prototype-hints.js')+'\n;'+read('preview-shortcuts.js')+worker.replace('SW_PATH','../sw.js');
entry=boot(entry,css(['onboarding/generated','onboarding/app','hotspot-hints']),script);
write('onboarding/index.html',addStartup(entry,'../'));
console.log({version,entry:Buffer.byteLength(entry),main:Buffer.byteLength(main),chunks});
