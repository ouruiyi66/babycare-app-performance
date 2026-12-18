const storageKey='babycare-test:assistant-conversation';
const replyGap=450;
const prompts={
 help:'看看能帮助做什么？',
 text:'睡觉出汗多是缺钙吗？',
 voice:'3月龄宝宝夜醒次数多少是正常的？',
 photo:'宝宝脚尖走路正常吗？'
};
const answerSources={
 help:['assistant-03','131:40504',1],
 text:['assistant-12','131:40584'],
 voice:['assistant-06','131:41371'],
 photo:['assistant-18','131:40621']
};
const earlierTurns={
 'assistant-03':['help'],
 'assistant-05':['help','voice'],
 'assistant-06':['help','voice'],
 'assistant-12':['text'],
 'assistant-18':['photo']
};

function readTurns(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(storageKey));
  return Array.isArray(saved)?saved:[];
 }catch{return [];}
}
function message(className,text){
 const bubble=document.createElement('div');
 bubble.className=className;
 if(text)bubble.textContent=text;
 return bubble;
}

export function createAssistantConversation(){
 const scroll=document.createElement('div');
 scroll.className='assistant-scroll assistant-thread';
 scroll.setAttribute('role','log');
 scroll.setAttribute('aria-label','对话内容，可上下滚动');
 scroll.tabIndex=0;

 let turns=readTurns(),history=[],activePage,replyTimer,newQuestion;
 const answers=new Map();
 const seed=route=>{
  if(turns.length)return;
  if(earlierTurns[route])history=earlierTurns[route];
  else if(route==='ai'||route==='assistant-07')history=[];
 };
 function save(){
  try{sessionStorage.setItem(storageKey,JSON.stringify(turns));}catch{}
 }
 function appendTurn({kind,readyAt}){
  const article=document.createElement('article');
  article.className='assistant-turn';
  article.dataset.kind=kind;
  article.dataset.replyAt=String(readyAt);
  const question=message('assistant-question');
  const prompt=document.createElement('p');
  prompt.textContent=prompts[kind];
  question.append(prompt);
  question.setAttribute('aria-label',kind==='voice'?`语音消息：${prompts[kind]}`:`你的消息：${prompts[kind]}`);
  if(kind==='photo'){
   const image=document.querySelector('#assistant-17 [data-node-id="131:40821"] img');
   if(image){
    const photo=document.createElement('img');
    photo.src=image.src;
    photo.alt='所选照片';
    question.prepend(photo);
   }
  }
  const reply=message('assistant-reply','正在回复…');
  reply.dataset.pending='';
  article.append(question,reply);
  scroll.append(article);
  return question;
 }
 function answer(kind){
  if(!answers.has(kind)){
   const [route,id,levels=0]=answerSources[kind];
   const page=document.getElementById(route);
   let source=page.querySelector(`[data-node-id="${id}"]`);
   for(let level=0;level<levels;level++)source=source.parentElement;
   // Use the existing answer paragraphs and lists without copying the Figma layout or hotspots.
   const blocks=[...source.querySelectorAll('p,ul')].filter(el=>!el.parentElement.closest('ul'));
   if(kind==='voice')blocks.push(page.querySelector('[data-node-id="131:41374"]'));
   answers.set(kind,blocks.map(el=>{
    const copy=el.cloneNode(true);
    for(const part of [copy,...copy.querySelectorAll('*')]){
     part.removeAttribute('class');
     part.removeAttribute('style');
     part.removeAttribute('data-node-id');
    }
    if(el.dataset.nodeId==='131:41374')copy.className='assistant-answer-note';
    return copy;
   }));
  }
  return answers.get(kind).map(el=>el.cloneNode(true));
 }
 function settle(){
  clearTimeout(replyTimer);
  if(!activePage)return;
  const now=Date.now();
  const atBottom=scroll.scrollHeight-scroll.scrollTop-scroll.clientHeight<28;
  for(const reply of scroll.querySelectorAll('.assistant-reply[data-pending]')){
   const {replyAt,kind}=reply.parentElement.dataset;
   if(Number(replyAt)>now){
    replyTimer=setTimeout(settle,Number(replyAt)-now);
    break;
   }
   reply.replaceChildren(...answer(kind));
   reply.setAttribute('aria-label','AI 回复');
   delete reply.dataset.pending;
  }
  if(atBottom)scroll.scrollTop=scroll.scrollHeight;
 }
 function show(page){
  clearTimeout(replyTimer);
  const changed=activePage!==page;
  if(changed)activePage?.classList.remove('assistant-has-conversation');
  activePage=page;
  if(!page){
   scroll.remove();
   return;
  }
  if(!turns.length)return;
  page.classList.add('assistant-has-conversation');
  const root=page.querySelector('.assistant-root')||page;
  if(scroll.parentElement!==root)root.append(scroll);
  settle();
  if(changed||newQuestion)scroll.scrollTop=scroll.scrollHeight;
  if(newQuestion&&['assistant-06','assistant-12','assistant-18'].includes(page.id)){
   const kind=newQuestion.parentElement.dataset.kind;
   if(kind!=='photo'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    newQuestion.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'});
   }
   newQuestion=undefined;
  }
 }
 function send(kind){
  if(!turns.length){
   turns=history.map(kind=>({kind,readyAt:0}));
   turns.forEach(appendTurn);
  }
  const replyDelay=kind==='voice'?2600:1800;
  const readyAt=Math.max(Date.now()+replyDelay,(turns.at(-1)?.readyAt||0)+replyGap);
  const turn={kind,readyAt};
  turns.push(turn);
  save();
  newQuestion=appendTurn(turn);
 }
 function reset(){
  clearTimeout(replyTimer);
  activePage?.classList.remove('assistant-has-conversation');
  scroll.remove();
  scroll.replaceChildren();
  turns=[];
  history=[];
  newQuestion=undefined;
  save();
 }
 turns.forEach(appendTurn);
 return {seed,show,send,reset};
}
