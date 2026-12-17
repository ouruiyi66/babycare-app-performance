// Animate only prototype-supplied text; cancelling never alters user input.
export function typePreset({text,write,done,delay=140,interval=85}) {
 let stopped=false,timer=0,index=0;const chars=[...text];
 const cancel=()=>{stopped=true;clearTimeout(timer);};
 write('');
 const tick=()=>{if(stopped)return;write(chars.slice(0,++index).join(''));if(index<chars.length)timer=setTimeout(tick,interval);else done?.();};
 timer=setTimeout(tick,delay);return cancel;
}
