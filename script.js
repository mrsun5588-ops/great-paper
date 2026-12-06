const $=s=>document.querySelector(s);
const editor=$('#editor'),paper=$('#paper'),tray=$('#tray');
const defaults=[
 ['حماس','s1','#ff6b35','#f7418f'],
 ['فضول','s2','#7b2ff7','#2b86ff'],
 ['تشويق','s3','#0f9b8e','#2de2a6'],
 ['مفاجأة','s4','#e63946','#ff9a3c'],
 ['إثارة','s5','#3a0ca3','#b5179e'],
 ['وااو','s6','#00a8e8','#6a4cff']
];
const palette=[['#ff6b35','#f7418f'],['#7b2ff7','#2b86ff'],['#0f9b8e','#2de2a6'],['#e63946','#ff9a3c'],['#3a0ca3','#b5179e'],['#00a8e8','#6a4cff']];

const SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
const IC={
 pin:SV+'<path d="M9 3h6l-1 6 3 3v1.5H7V12l3-3z"/><path d="M12 13.5V21"/></svg>',
 pen:SV+'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
 trash:SV+'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
 flame:SV+'<path d="M12 3s5.5 4.2 5.5 9.5a5.5 5.5 0 0 1-11 0C6.5 10 8 8.7 8.8 7.5c.6 1.6 1.6 2.4 2.7 2.7C11.4 7.6 11.3 5.3 12 3z"/></svg>',
 ask:SV+'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8M12 17h.01"/></svg>',
 clap:SV+'<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M3 10l3-6h4l-3 6M10 10l3-6h4l-3 6M17 10l3-6"/></svg>',
 gift:SV+'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2.500 0-4.500-1-4.500-2.800S10 3 12 8c2-5 4.500-3.800 4.500-2.300S14.500 8 12 8z"/></svg>',
 bolt:SV+'<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/></svg>',
 spark:SV+'<path d="M12 3l1.8 5.2L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/><path d="M19 15l.7 1.800 1.800.7-1.800.7L19 20l-.7-1.800-1.800-.7 1.800-.7z"/></svg>',
 heart:SV+'<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/></svg>',
 smile:SV+'<circle cx="12" cy="12" r="9"/><path d="M8.500 14c1 1.500 2.200 2 3.500 2s2.500-.5 3.500-2M9 9.500h.01M15 9.500h.01"/></svg>',
 drop:SV+'<path d="M12 3.500s6 6 6 10.500a6 6 0 0 1-12 0C6 9.500 12 3.500 12 3.500z"/></svg>',
 star:SV+'<path d="M12 3.500l2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/></svg>',
 eye:SV+'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/></svg>',
 tag:SV+'<path d="M3.500 12.500V4.500h8l9 9-8 8z"/><circle cx="8" cy="9" r="1"/></svg>'
};
const ICMAP=[[/حماس|نار|حار|قوة|طاقة/,'flame'],[/فضول|سؤال|ليش|كيف|؟|\?|غريب/,'ask'],[/تشويق|فيلم|ترقب|مشهد|سينما|حلقة/,'clap'],[/مفاجأ|هدية|جائزة|عيد/,'gift'],[/إثارة|اثارة|صدمة|سرعة|برق|فجأة/,'bolt'],[/وااو|واو|رائع|جميل|ممتاز|سحر/,'spark'],[/حب|قلب|عشق|شوق/,'heart'],[/ضحك|فرح|مرح|سعاد|ابتسام|نكتة/,'smile'],[/حزن|بكاء|دمع|وجع|ألم|الم/,'drop'],[/مهم|نجم|تميز|خاص/,'star'],[/انتبه|شوف|نظر|لاحظ|عين/,'eye']];
function setIcon(el){
  const lb=el.querySelector('.lb');if(!lb)return;
  let ic=el.querySelector('.ic');if(!ic){ic=document.createElement('span');ic.className='ic';el.insertBefore(ic,el.firstChild)}
  const t=lb.textContent,m=ICMAP.find(r=>r[0].test(t));
  ic.innerHTML=IC[m?m[1]:'tag'];
}
function makeChip(label,shape,c1,c2){
  const el=document.createElement('span');
  el.className='chip '+shape;el.dataset.shape=shape;el.dataset.c1=c1;el.dataset.c2=c2;
  el.style.setProperty('--c1',c1);el.style.setProperty('--c2',c2);
  el.contentEditable='false';
  el.innerHTML='<span class="ic"></span><span class="lb"></span><i class="ed">✎</i><i class="x">×</i>';
  el.querySelector('.lb').textContent=String(label).replace(/[\s\u200d\ufe0f]*\p{Extended_Pictographic}[\p{Extended_Pictographic}\s\u200d\ufe0f]*$/u,'')||'زر';
  setIcon(el);
  return el;
}
function cloneChip(el){return makeChip(el.querySelector('.lb').textContent,el.dataset.shape,el.dataset.c1,el.dataset.c2)}

function editLabel(chip){
  const lb=chip.querySelector('.lb');
  lb.contentEditable='true';lb.focus();
  const r=document.createRange();r.selectNodeContents(lb);
  const s=getSelection();s.removeAllRanges();s.addRange(r);
  const done=()=>{lb.contentEditable='false';if(!lb.textContent.trim())lb.textContent='زر';lb.removeEventListener('blur',done)};
  lb.addEventListener('blur',done);
  lb.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lb.blur()}};
}

// tray
defaults.forEach(d=>tray.appendChild(makeChip(...d)));
const add=document.createElement('span');add.className='chip add';add.textContent='＋ زر جديد';
tray.appendChild(add);
add.onclick=()=>{
  const i=tray.querySelectorAll('.chip:not(.add)').length;
  const c=palette[i%6],sh='s'+((i%6)+1);
  const ch=makeChip('زر جديد 🌟',sh,c[0],c[1]);
  tray.insertBefore(ch,add);editLabel(ch);
};

// drag
let drag=null;
function caretAt(x,y){
  if(document.caretRangeFromPoint)return document.caretRangeFromPoint(x,y);
  if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(!p)return null;const r=document.createRange();r.setStart(p.offsetNode,p.offset);return r}
  return null;
}
// أقرب موضع نص: دايمًا بعد الكلمة اللي تحت الإصبع (أو بعد زر/عنصر)، ما يوقف وسط كلمة
function snapRange(x,y){
  const rect=editor.getBoundingClientRect();
  const sp=c=>/[\s\u200B\u00A0]/.test(c);
  const endR=()=>{const q=document.createRange();q.selectNodeContents(editor);q.collapse(false);return q};
  if(!(x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom))return endR();
  let r=caretAt(x,y);
  if(!r||!editor.contains(r.startContainer))return endR();
  const el0=r.startContainer.nodeType===1?r.startContainer:r.startContainer.parentElement;
  const blk=el0&&el0.closest&&el0.closest('.chip,.tk,.dr,.gw,.em');
  if(blk&&editor.contains(blk)){r.setStartAfter(blk);r.collapse(true);return r}
  if(r.startContainer.nodeType===3){
    const t=r.startContainer,len=t.data.length;let o=r.startOffset;
    while(o>0&&sp(t.data[o-1]))o--;
    if(o===0)while(o<len&&sp(t.data[o]))o++;
    while(o<len&&!sp(t.data[o]))o++;
    // أول كلمة في الورقة: إذا الإصبع في نصفها الأول، ضع الزر قبلها
    {
      let ws=o;while(ws>0&&!sp(t.data[ws-1]))ws--;
      if(o>ws){
        const pre=document.createRange();pre.setStart(editor,0);pre.setEnd(t,ws);
        const fr=pre.cloneContents();
        if(!fr.textContent.replace(/[\s​ ]/g,'')&&!fr.querySelector('.chip,.tk,.dr,.gw,.em')){
          const wr=document.createRange();wr.setStart(t,ws);wr.setEnd(t,o);
          const b=wr.getBoundingClientRect();
          const rtl=getComputedStyle(editor).direction==='rtl';
          if(y>=b.top-6&&y<=b.bottom+6&&(rtl?x>b.left+b.width/2:x<b.left+b.width/2))o=ws;
        }
      }
    }
    r.setStart(t,o);r.collapse(true);
  }
  return r;
}
function caretRect(r){
  const rtl=getComputedStyle(editor).direction==='rtl';
  const c=r.startContainer,o=r.startOffset;let b=null;
  const ch=(n,i)=>{const q=document.createRange();q.setStart(n,i);q.setEnd(n,i+1);return q.getBoundingClientRect()};
  if(c.nodeType===3&&o>0)b=ch(c,o-1);
  else if(c.nodeType===1){
    const n=c.childNodes[o-1];
    if(n&&n.nodeType===1)b=n.getBoundingClientRect();
    else if(n&&n.nodeType===3&&n.data.length)b=ch(n,n.data.length-1);
  }
  if(!b||(!b.width&&!b.height)){const q=r.getClientRects()[0];return q?{x:q.left,top:q.top,h:q.height}:null}
  return{x:rtl?b.left:b.right,top:b.top,h:b.height};
}
const dropInd=document.createElement('div');
dropInd.style.cssText='position:fixed;z-index:998;width:5px;border-radius:2px;pointer-events:none;display:none;background:linear-gradient(180deg,#fff4cf,#d3bc8e);box-shadow:0 0 10px 2px rgba(255,214,120,.95)';
document.body.appendChild(dropInd);
function showInd(r){
  const c=r&&caretRect(r);
  if(!c){dropInd.style.display='none';return}
  dropInd.style.display='block';dropInd.style.left=(c.x-1.5)+'px';dropInd.style.top=(c.top-2)+'px';dropInd.style.height=(c.h+4)+'px';
}
// مكان مؤقت حيّ: النص ينفتح له فراغ بحجم الزر في المكان اللي بينزل فيه
let ph=null;
function rmPh(){if(ph){ph.remove();ph=null;editor.normalize()}}
function placePh(x,y,w){
  rmPh();
  const rect=editor.getBoundingClientRect();
  dropInd.style.display='none';
  if(!(x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom))return;
  const r=snapRange(x,y);
  ph=document.createElement('span');ph.className='dph';ph.contentEditable='false';
  ph.style.width=(w||70)+'px';
  r.insertNode(ph);
}
// الزر يتحرك بحرية بأي مكان بالورقة، وعند الترك يلتصق بأقرب موضع نص
function overPaper(x,y){const p=paper.getBoundingClientRect();return x>=p.left&&x<=p.right&&y>=p.top&&y<=p.bottom}
function clampXY(x,y){const r=editor.getBoundingClientRect();return[Math.max(r.left+6,Math.min(r.right-6,x)),Math.max(r.top+6,Math.min(r.bottom-6,y))]}
function insertAt(chip,x,y,pre){
  const r=pre||snapRange(x,y);
  const sp=document.createTextNode('\u200B ');
  r.insertNode(sp);r.insertNode(chip);
}
document.addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('.chip'))e.preventDefault()});
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.chip'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{
  const chip=e.target.closest('.chip');
  if(!chip||chip.classList.contains('add'))return;
  if(e.target.closest('.ed')||e.target.closest('.x'))return;
  const lb=chip.querySelector('.lb');
  if(lb.contentEditable==='true')return;
  drag={chip,inEditor:editor.contains(chip),sx:e.clientX,sy:e.clientY,ghost:null};
  try{chip.setPointerCapture(e.pointerId)}catch(_){}
});
document.addEventListener('pointermove',e=>{
  if(!drag)return;
  if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<2)return;
    const g=cloneChip(drag.chip);g.classList.add('fgh');document.body.appendChild(g);drag.ghost=g;drag.w=Math.max(60,g.offsetWidth);
    drag.chip.style.opacity='.35';
    getSelection().removeAllRanges();
  }
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
  {
    const er=editor.getBoundingClientRect();
    if(e.clientX>=er.left&&e.clientX<=er.right){
      if(e.clientY<er.top+36&&e.clientY>=er.top-10)editor.scrollTop-=10;
      else if(e.clientY>er.bottom-36&&e.clientY<=er.bottom+10)editor.scrollTop+=10;
    }
    if(overPaper(e.clientX,e.clientY)){const c=clampXY(e.clientX,e.clientY);showInd(snapRange(c[0],c[1]))}else dropInd.style.display='none';
  }
  e.preventDefault();
},{passive:false});
document.addEventListener('pointerup',e=>{
  if(!drag)return;
  const d=drag;drag=null;
  d.chip.style.opacity='';
  if(!d.ghost)return;
  d.ghost.remove();dropInd.style.display='none';rmPh();
  const nc=cloneChip(d.chip);
  const over=overPaper(e.clientX,e.clientY);
  const cp=clampXY(e.clientX,e.clientY);
  if(d.inEditor){
    d.chip.style.opacity='';
    if(over){const pre=snapRange(cp[0],cp[1]);d.chip.remove();insertAt(nc,0,0,pre)}
    else if(!tray.contains(document.elementFromPoint(e.clientX,e.clientY)))d.chip.remove();
  }else if(over){insertAt(nc,cp[0],cp[1])}
});
document.addEventListener('pointercancel',()=>{dropInd.style.display='none';rmPh();if(drag){drag.ghost&&drag.ghost.remove();drag.chip.style.opacity='';drag=null}});

// edit / delete
document.addEventListener('dblclick',e=>{const c=e.target.closest('.chip');if(c&&!c.classList.contains('add')){editLabel(c)}});
document.addEventListener('click',e=>{
  const ed=e.target.closest('.ed');if(ed)return editLabel(ed.closest('.chip'));
  const x=e.target.closest('.x');if(x&&editor.contains(x))x.closest('.chip').remove();
});
// show pencil/x
const st=document.createElement('style');
st.textContent='#tray .chip .ed{display:inline-flex}#editor .chip .x{display:inline-flex}';
document.head.appendChild(st);

// كلمات خاصة: مهمة ← دائرة ماسية، مسودة ← أيقونة تفتح ورقة صغيرة
/* ===== غيّر أسماء الأوامر من هنا: 'اسمك الجديد':'الاسم الأصلي' (بدون ة، اكتب ه) =====
   الأصلية: مهمه مسوده تنبيه تاريخ تحفيز عنوان خطه ترتيب خلفيه */
const ALIAS={'هدف':'مهمه'};
const spNorm=w=>w.replace(/[ةه]/g,'ه').replace(/[أإآ]/g,'ا');
function special(w){const x=spNorm(ALIAS[spNorm(w)]||w);return x==='مهمه'||x==='task'?'task':(x==='مسوده'||x==='draft'?'draft':null)}
function makeSpecial(kind){
  const el=document.createElement('span');el.contentEditable='false';
  if(kind==='task'){el.className='tk';el.setAttribute('role','checkbox');el.setAttribute('aria-checked','false');el.setAttribute('aria-label','مهمة')}
  else{el.className='dr';el.setAttribute('role','button');el.setAttribute('aria-label','مسودة')}
  return el;
}
// auto-convert typed word to button
const norm=s=>s.replace(/[\u200B\u00A0]/g,'').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
editor.addEventListener('input',e=>{
  if(e.inputType!=='insertText'||!e.data||!/^\s$/.test(e.data))return;
  const sel=getSelection();if(!sel.rangeCount)return;
  const node=sel.anchorNode,off=sel.anchorOffset;
  if(!node||node.nodeType!==3||!editor.contains(node))return;
  const m=node.data.slice(0,off).match(/(\S+)\s$/);if(!m)return;
  const w=norm(m[1]);if(!w)return;
  const kind=special(w);
  const src=kind?null:[...tray.querySelectorAll('.chip:not(.add)')].find(c=>norm(c.querySelector('.lb').textContent)===w);
  if(!kind&&!src)return;
  const start=off-m[0].length,end=start+m[1].length;
  const r=document.createRange();r.setStart(node,start);r.setEnd(node,end);r.deleteContents();
  const chip=kind?makeSpecial(kind):cloneChip(src);r.insertNode(chip);
  const nx=chip.nextSibling,c=document.createRange();
  if(nx&&nx.nodeType===3){c.setStart(nx,Math.min(1,nx.length))}else{c.setStartAfter(chip)}
  c.collapse(true);sel.removeAllRanges();sel.addRange(c);
});

// tray controls
const ts=$('#ts');
function trayMax(){return Math.max(0,tray.scrollWidth-tray.clientWidth)}
tray.addEventListener('scroll',()=>{const m=trayMax();ts.value=m?Math.abs(tray.scrollLeft)/m*1000:0});
ts.addEventListener('input',()=>{const m=trayMax();const rtl=getComputedStyle(tray).direction==='rtl';tray.scrollLeft=(rtl?-1:1)*ts.value/1000*m});
$('#tl').onclick=()=>tray.scrollBy({left:-180,behavior:'smooth'});
$('#tr').onclick=()=>tray.scrollBy({left:180,behavior:'smooth'});

// notes
const notes=[];
let zTop=20;
function openNote(anchor){
  const n=document.createElement('div');n.className='note';
  n.innerHTML='<div class="nh"><span>'+IC.pin+' ملاحظة</span><button class="nc" title="إغلاق">✕</button></div><div class="nt" contenteditable="true" spellcheck="false"></div><button class="mb" title="فتح الملاحظة">'+IC.pin+'</button>';
  const off=notes.length*18;
  n.style.top=(30+off)+'px';n.style.left=(20+off)+'px';n.style.zIndex=++zTop;
  paper.appendChild(n);notes.push(n);
  n.querySelector('.nc').onclick=()=>n.classList.add('mini');
  const mb=n.querySelector('.mb');
  mb.onclick=()=>{if(Date.now()-(n._mvt||0)<350)return;n.classList.remove('mini');n.style.zIndex=++zTop;n.querySelector('.nt').focus()};
  let md=null;
  mb.addEventListener('pointerdown',e=>{md={x:e.clientX,y:e.clientY,l:n.offsetLeft,t:n.offsetTop,m:0};mb.setPointerCapture(e.pointerId);n.style.zIndex=++zTop});
  mb.addEventListener('pointermove',e=>{if(!md)return;const dx=e.clientX-md.x,dy=e.clientY-md.y;if(!md.m&&Math.hypot(dx,dy)<6)return;md.m=1;
    n.style.left=Math.max(0,Math.min(paper.clientWidth-n.offsetWidth,md.l+dx))+'px';n.style.top=Math.max(0,Math.min(paper.clientHeight-n.offsetHeight,md.t+dy))+'px'});
  mb.addEventListener('pointerup',()=>{if(md&&md.m)n._mvt=Date.now();md=null});
  const h=n.querySelector('.nh');let o=null;
  h.addEventListener('pointerdown',e=>{if(e.target.closest('.nc,.nd'))return;h.setPointerCapture(e.pointerId);n.style.zIndex=++zTop;o={x:e.clientX-n.offsetLeft,y:e.clientY-n.offsetTop}});
  h.addEventListener('pointermove',e=>{if(!o)return;
    const x=Math.max(0,Math.min(paper.clientWidth-n.offsetWidth,e.clientX-o.x));
    const y=Math.max(0,Math.min(paper.clientHeight-n.offsetHeight,e.clientY-o.y));
    n.style.left=x+'px';n.style.top=y+'px'});
  h.addEventListener('pointerup',()=>{o=null});
  if(!anchor){
    const nd=document.createElement('button');nd.className='nd';nd.innerHTML=IC.trash;nd.title='حذف الملاحظة';
    h.insertBefore(nd,h.querySelector('.nc'));let tm;
    nd.onclick=()=>{
      if(nd.dataset.s){clearTimeout(tm);n.remove();const i=notes.indexOf(n);if(i>-1)notes.splice(i,1);updateBadge();return}
      nd.dataset.s=1;nd.textContent='تأكيد الحذف';nd.classList.add('sure');
      tm=setTimeout(()=>{nd.dataset.s='';nd.innerHTML=IC.trash;nd.classList.remove('sure')},2500)};
  }
  n.querySelector('.nt').focus();
  updateBadge();
  if(anchor){
    n.querySelector('.nh span').innerHTML=IC.pen+' مسودة';
    n.querySelector('.nc').onclick=()=>{n.style.display='none'};
    const del=document.createElement('button');del.className='nc';del.innerHTML=IC.trash;del.title='حذف المسودة';
    del.style.cssText='margin-inline-start:auto;margin-inline-end:6px;font-size:12px';
    n.querySelector('.nh').insertBefore(del,n.querySelector('.nc'));
    del.onclick=()=>{const ic=editor.querySelector('.dr[data-nid="'+anchor.dataset.nid+'"]');if(ic)ic.remove();removeOrphans()};
    const pr=paper.getBoundingClientRect(),ar=anchor.getBoundingClientRect();
    n.style.left=Math.max(0,Math.min(paper.clientWidth-n.offsetWidth,ar.left-pr.left+ar.width/2-n.offsetWidth/2))+'px';
    n.style.top=Math.max(0,Math.min(paper.clientHeight-n.offsetHeight,ar.bottom-pr.top+8))+'px';
  }
  return n;
}
function updateBadge(){
  const c=0;
  const b=$('#badge');b.textContent=c;b.style.display=c?'flex':'none';
}
$('#noteBtn').onclick=()=>openNote();
const draftNotes={};let nidc=0;
function openDraft(icon){
  let id=icon.dataset.nid;if(!id){id=icon.dataset.nid='d'+(++nidc)}
  const n=draftNotes[id];
  if(n&&n.isConnected){
    if(n.style.display==='none'){n.style.display='';n.style.zIndex=++zTop;n.querySelector('.nt').focus()}
    else n.style.display='none';
    return;
  }
  draftNotes[id]=openNote(icon);
}
editor.addEventListener('beforeinput',e=>{
  if(e.inputType!=='deleteContentBackward'||devOn)return;
  const sel=getSelection();if(!sel.rangeCount||!sel.isCollapsed)return;
  const n=sel.anchorNode,o=sel.anchorOffset,zw=/^\u200B*$/;
  let prev=null;
  if(n.nodeType===3){if(zw.test(n.data.slice(0,o)))prev=n.previousSibling}
  else prev=n.childNodes[o-1]||null;
  while(prev&&prev.nodeType===3&&zw.test(prev.data))prev=prev.previousSibling;
  if(prev&&prev.nodeType===1&&prev.matches('.tk,.dr,.chip')){e.preventDefault();prev.remove()}
});
function removeOrphans(){
  for(const id in draftNotes){
    if(!editor.querySelector('.dr[data-nid="'+id+'"]')){const n=draftNotes[id];if(n){n.remove();const i=notes.indexOf(n);if(i>-1)notes.splice(i,1)}delete draftNotes[id]}
  }
}
new MutationObserver(removeOrphans).observe(editor,{childList:true,subtree:true});
editor.addEventListener('click',e=>{
  const t=e.target.closest('.tk');
  if(t){const d=t.classList.toggle('done');t.setAttribute('aria-checked',d?'true':'false');return}
  const d=e.target.closest('.dr');
  if(d)openDraft(d);
});

// تطوير: كتابة بنص ذهبي في أي مكان
const gl=document.createElement('div');gl.id='gl';paper.appendChild(gl);
editor.addEventListener('scroll',()=>{gl.style.transform='translateY('+(-editor.scrollTop)+'px)'});
const devBtn=$('#devBtn'),cancelBtn=$('#cancelBtn'),hintEl=$('#hint'),hint0=hintEl.textContent;
let devOn=false,snap=null,gd=null;
function setDev(on){
  devOn=on;document.body.classList.toggle('dev',on);if(!on)deselectW();
  editor.contentEditable=on?'false':'true';
  devBtn.textContent=on?'✅ تم تطوير':'🪄 تطوير';
  cancelBtn.style.display=on?'':'none';
  hintEl.textContent=on?'اضغط في أي مكان واكتب بنص ألماسي 💎 • اضغط ✥ مرة واحدة فيظهر شريط تحريك تحت، حرّك فيه بدون ما يغطي إصبعك النص • ثم اضغط «تم تطوير»':hint0;
  if(on){document.querySelectorAll('.gspark').forEach(x=>x.remove());document.querySelectorAll('.gbox.reveal').forEach(x=>x.classList.remove('reveal'));snap={e:editor.innerHTML,g:gl.innerHTML};getSelection().removeAllRanges()}
}
function newBox(x,y){
  const pr=paper.getBoundingClientRect(),X=Math.max(x,pr.left+130);
  const w=document.createElement('div');w.className='gw';w.contentEditable='false';
  w.style.right=(pr.right-X)+'px';w.style.top=(y-pr.top+editor.scrollTop-18)+'px';w.style.maxWidth=(X-pr.left-8)+'px';
  w.innerHTML='<span class="gh" contenteditable="false">✥</span><div class="gbox draft" contenteditable="true" spellcheck="false"></div>';
  gl.appendChild(w);w.querySelector('.gbox').focus();
}
function overlapsText(rc,w){
  const hit=r=>r.width>1&&r.height>1&&r.left<rc.right-4&&r.right>rc.left+4&&r.top<rc.bottom-4&&r.bottom>rc.top+4;
  const wk=document.createTreeWalker(editor,NodeFilter.SHOW_TEXT);let n;
  while((n=wk.nextNode())){
    if(!n.data.replace(/[\u200B\s]/g,'')||(w&&w.contains(n)))continue;
    const r=document.createRange();r.selectNodeContents(n);
    for(const q of r.getClientRects())if(hit(q))return true;
  }
  for(const c of editor.querySelectorAll('.chip,.gw,.tk,.dr,.em'))if(c!==w&&!(w&&w.contains(c))&&hit(c.getBoundingClientRect()))return true;
  return false;
}
function inlineize(w,rc){
  const er0=editor.getBoundingClientRect();
  const cx=Math.max(er0.left+4,Math.min(er0.right-4,rc.right-8));
  const cy=Math.max(er0.top+4,Math.min(er0.bottom-4,rc.top+rc.height/2));
  const fallback=()=>{const q=document.createRange();q.selectNodeContents(editor);q.collapse(false);return q};
  const fix=q=>{
    const el=q.startContainer.nodeType===1?q.startContainer:q.startContainer.parentElement;
    const blk=el&&el.closest&&el.closest('.chip,.gw,.tk,.dr,.em');
    if(blk&&blk!==w){q.setStartAfter(blk);q.collapse(true)}
    return q;
  };
  const put=q=>{
    w.classList.add('in');w.style.right='';w.style.top='';w.style.maxWidth='';
    const sp=document.createTextNode('\u200B ');
    q.insertNode(sp);q.insertNode(w);
    w._sp=sp;
  };
  // هل المؤشر بعد آخر كلمة (تحت النص أو بعد نهاية آخر سطر)؟ إذا نعم: ضعه في النهاية
  let atEnd=false;
  {
    const all=document.createRange();all.selectNodeContents(editor);
    const rs=[...all.getClientRects()].filter(q=>q.width>0&&q.height>1);
    const lr=rs[rs.length-1];
    if(lr){
      const rtl=getComputedStyle(editor).direction==='rtl';
      if(cy>lr.bottom+7||(cy>=lr.top-7&&(rtl?cx<lr.left:cx>lr.right)))atEnd=true;
    }
  }
  if(atEnd){put(fix(fallback()));return}
  w.style.pointerEvents='none';
  let r=caretAt(cx,cy);
  w.style.pointerEvents='';
  if(!r||!editor.contains(r.startContainer))r=fallback();
  // إذا وقع المؤشر وسط كلمة، ارجع لبداية الكلمة عشان الكلمة كلها تروح بعد النص المتطور
  // (وإذا كان عند نهاية الكلمة، خله هناك: يعني بعدها)
  if(r.startContainer.nodeType===3){
    const t=r.startContainer;let o=r.startOffset;
    const sp=c=>/[\s\u200B\u00A0]/.test(c);
    if(o>0&&o<t.data.length&&!sp(t.data[o-1])&&!sp(t.data[o])){
      while(o>0&&!sp(t.data[o-1]))o--;
      r.setStart(t,o);r.collapse(true);
    }
  }
  const lineOf=q=>{const c=q.getClientRects()[0];return c&&c.height>1?c.top+c.height/2:cy};
  r=fix(r);
  const ly=lineOf(r);
  put(r);
  const rr=w.getBoundingClientRect();
  // إذا ما كفى المكان في آخر السطر فنزل للسطر اللي بعده: رجّعه لبداية نفس السطر
  if(Math.abs(rr.top+rr.height/2-ly)>22){
    w.remove();if(w._sp)w._sp.remove();editor.normalize();
    let q=caretAt(er0.right-21,ly);
    if(!q||!editor.contains(q.startContainer))q=fallback();
    put(fix(q));
  }
}
function settle(w){
  if(!w.isConnected||w.classList.contains('in'))return;
  const rc=w.getBoundingClientRect();
  if(overlapsText(rc,w))inlineize(w,rc);
}
editor.addEventListener('click',e=>{
  if(!devOn||e.target.closest('.chip,.gw,.tk,.dr,.em'))return;
  deselectW();newBox(e.clientX,e.clientY);
});
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('.gbox');
  if(!devOn||!b||!b.classList.contains('done'))return;
  b.classList.remove('done');b.classList.add('draft');b.contentEditable='true';b.focus();
  const r=document.createRange();r.selectNodeContents(b);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);
});
document.addEventListener('focusout',e=>{
  const b=e.target.closest&&e.target.closest('.gbox');
  if(devOn&&b&&!b.textContent.trim()&&!gd)b.closest('.gw').remove();
});
document.addEventListener('paste',e=>{
  if(e.target.closest&&e.target.closest('.gbox')){e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text'))}
});
document.addEventListener('pointerdown',e=>{
  const h=e.target.closest&&e.target.closest('.gh');if(!devOn||!h)return;
  const w=h.closest('.gw'),rc=w.getBoundingClientRect();
  gd={w,offX:rc.right-e.clientX,offY:rc.top-e.clientY,h:rc.height,sx:e.clientX,sy:e.clientY,moved:false};
  e.preventDefault();
});
document.addEventListener('pointermove',e=>{
  if(!gd)return;
  const w=gd.w;
  if(!gd.moved){
    if(Math.hypot(e.clientX-gd.sx,e.clientY-gd.sy)<5)return;
    gd.moved=true;
  }
  // الحركة محصورة بمواضع النص فقط: يطلع من مكانه ويدخل أقرب موضع بين الكلمات
  if(w._sp){w._sp.remove();w._sp=null}
  w.remove();w.classList.remove('in');editor.normalize();
  inlineize(w,{right:e.clientX+gd.offX,top:e.clientY+gd.offY,height:gd.h});
  e.preventDefault();
},{passive:false});
document.addEventListener('pointerup',()=>{if(!gd)return;const g=gd;gd=null;if(g.moved){g.w._anim=true;settle(g.w)}selectW(g.w)});
document.addEventListener('pointercancel',()=>{gd=null});
// ضغطة مطوّلة على النص المتطور ← تظهر سلة بالأسفل، وإذا أفلتّه عليها ينحذف
const trashEl=document.createElement('div');trashEl.id='trashZone';trashEl.innerHTML=IC.trash;document.body.appendChild(trashEl);
let hold=null,holdEnd=0;
const trashHit=(x,y)=>{const r=trashEl.getBoundingClientRect();return Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2))<r.width*.9};
function holdCancel(){
  if(!hold)return;
  clearTimeout(hold.t);if(hold.g)hold.g.remove();
  if(hold.w)hold.w.style.opacity='';
  trashEl.classList.remove('on','hot');hold=null;
}
document.addEventListener('pointerdown',e=>{
  if(!devOn||gd)return;
  const w=e.target.closest&&e.target.closest('.gw');
  if(!w||e.target.closest('.gh'))return;
  holdCancel();
  const h=hold={w,pid:e.pointerId,sx:e.clientX,sy:e.clientY,cx:e.clientX,cy:e.clientY,on:false,g:null};
  h.t=setTimeout(()=>{
    if(hold!==h)return;
    h.on=true;
    if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    getSelection().removeAllRanges();
    const g=w.cloneNode(true);g.classList.add('hg');
    g.querySelectorAll('.gh').forEach(x=>x.remove());
    const b=g.querySelector('.gbox');if(b){b.contentEditable='false';b.classList.remove('draft','reveal')}
    document.body.appendChild(g);h.g=g;
    g.style.left=h.cx+'px';g.style.top=h.cy+'px';
    w.style.opacity='.3';
    trashEl.classList.add('on');trashEl.classList.toggle('hot',trashHit(h.cx,h.cy));
    try{w.setPointerCapture(h.pid)}catch(_){}
    if(navigator.vibrate)navigator.vibrate(30);
  },450);
});
document.addEventListener('pointermove',e=>{
  if(!hold)return;
  hold.cx=e.clientX;hold.cy=e.clientY;
  if(!hold.on){if(Math.hypot(e.clientX-hold.sx,e.clientY-hold.sy)>10)holdCancel();return}
  hold.g.style.left=e.clientX+'px';hold.g.style.top=e.clientY+'px';
  trashEl.classList.toggle('hot',trashHit(e.clientX,e.clientY));
  e.preventDefault();
},{passive:false});
document.addEventListener('pointerup',e=>{
  if(!hold)return;
  const h=hold,w=h.w,del=h.on&&trashHit(e.clientX,e.clientY);
  if(h.on)holdEnd=Date.now();
  holdCancel();
  if(del&&w.isConnected){
    if(w._sp&&w._sp.parentNode)w._sp.remove();
    if(selW===w)deselectW();
    w.remove();editor.normalize();
  }
});
document.addEventListener('pointercancel',holdCancel);
document.addEventListener('contextmenu',e=>{if(hold&&hold.on)e.preventDefault()});
document.addEventListener('click',e=>{if(Date.now()-holdEnd<500){e.stopPropagation();e.preventDefault()}},true);
function devFinish(){
  const anim=[];
  document.querySelectorAll('.gw').forEach(w=>{
    const b=w.querySelector('.gbox');
    if(!b.textContent.trim()){w.remove();return}
    if(b.classList.contains('draft')||w._anim){anim.push(b);w._anim=false}
    b.contentEditable='false';b.classList.remove('draft');b.classList.add('done');
  });
  gl.querySelectorAll('.gw').forEach(settle);
  if(document.activeElement)document.activeElement.blur();
  setDev(false);
  requestAnimationFrame(()=>anim.forEach(burst));
}
function burst(b){
  b.classList.remove('reveal');void b.offsetWidth;b.classList.add('reveal');
  setTimeout(()=>b.classList.remove('reveal'),1200);
  const w=b.closest('.gw');if(!w)return;
  const icons=['✨','✦','✧','💎','⭐'];
  for(let i=0;i<9;i++){
    const sp=document.createElement('span');sp.className='gspark';sp.textContent=icons[i%icons.length];
    const a=Math.random()*Math.PI*2,d=40+Math.random()*50;
    sp.style.setProperty('--dx',Math.cos(a)*d*1.4+'px');sp.style.setProperty('--dy',Math.sin(a)*d+'px');
    sp.style.animationDelay=(Math.random()*0.15)+'s';
    w.appendChild(sp);setTimeout(()=>sp.remove(),1200);
  }
}
function devCancel(){
  if(snap){editor.innerHTML=snap.e;gl.innerHTML=snap.g}
  if(document.activeElement)document.activeElement.blur();
  setDev(false);
}

// شريط تحريك النص المتطور
const mv=$('#mv'),mvs=$('#mvs');let selW=null;
const isSp=c=>/[\s\u200B\u00A0]/.test(c);
function getSlots(){
  const out=[];
  let r=document.createRange();r.setStart(editor,0);r.collapse(true);out.push(r);
  const wk=document.createTreeWalker(editor,NodeFilter.SHOW_TEXT);let n;
  while((n=wk.nextNode())){
    if(n.parentElement.closest('.chip,.gw,.tk,.dr,.em'))continue;
    const d=n.data;if(!d.replace(/[\u200B\s]/g,''))continue;
    for(let o=0;o<d.length;o++){
      if(isSp(d[o]))continue;
      if(o===0||isSp(d[o-1])){const q=document.createRange();q.setStart(n,o);q.collapse(true);out.push(q)}
    }
  }
  const e=document.createRange();e.selectNodeContents(editor);e.collapse(false);out.push(e);
  return out;
}
function detachW(w){
  const m=document.createRange();m.setStartBefore(w);m.collapse(true);
  if(w._sp&&w._sp.parentNode)w._sp.remove();
  w.remove();editor.normalize();return m;
}
function placeInline(w,q){
  w.classList.add('in');w.style.right='';w.style.top='';w.style.maxWidth='';
  const sp=document.createTextNode('\u200B ');
  q.insertNode(sp);q.insertNode(w);w._sp=sp;
}
function deselectW(){
  if(selW)selW.classList.remove('sel');
  selW=null;mv.classList.remove('on');$('#ctl').style.display='';
}
function selectW(w){
  if(!devOn||!w||!w.isConnected)return;
  if(selW&&selW!==w)selW.classList.remove('sel');
  selW=w;w.classList.add('sel');
  let slots,idx=0;
  if(w.classList.contains('in')){
    const m=detachW(w);slots=getSlots();
    idx=slots.filter(q=>m.comparePoint(q.startContainer,q.startOffset)<0).length;
    idx=Math.min(idx,slots.length-1);
    placeInline(w,slots[idx]);
  }else{
    slots=getSlots();
    const rc=w.getBoundingClientRect(),cx=rc.left+rc.width/2,cy=rc.top+rc.height/2;let best=1e9;
    slots.forEach((q,i)=>{
      const b=q.getClientRects()[0]||q.startContainer.parentElement.getBoundingClientRect();
      const d=Math.hypot(b.left-cx,b.top+b.height/2-cy);if(d<best){best=d;idx=i}
    });
  }
  mvs.max=slots.length-1;mvs.value=idx;
  mv.classList.add('on');$('#ctl').style.display='none';
}
function mvSet(i){
  const w=selW;if(!w||!w.isConnected)return;
  if(w.classList.contains('in'))detachW(w);
  const s=getSlots();i=Math.max(0,Math.min(s.length-1,i));
  placeInline(w,s[i]);
  mvs.max=s.length-1;mvs.value=i;w._anim=true;
  w.scrollIntoView({block:'nearest',inline:'nearest'});
}
mvs.addEventListener('input',()=>mvSet(+mvs.value));
$('#mvp').onclick=()=>mvSet(+mvs.value-1);
$('#mvn').onclick=()=>mvSet(+mvs.value+1);
$('#mvx').onclick=deselectW;
const trBtn=$('#trBtn');
trBtn.onclick=()=>{
  const on=document.body.classList.toggle('tr-on');
  trBtn.classList.toggle('on',on);
  trBtn.textContent=on?'🎛️ إخفاء':'🎛️ الأزرار';
  if(on)tray.dispatchEvent(new Event('scroll'));
};
devBtn.onclick=()=>devOn?devFinish():setDev(true);
cancelBtn.onclick=devCancel;
const menuBtn=$('#menuBtn'),menuPop=$('#menuPop');
const setMenu=o=>{menuPop.hidden=!o;menuBtn.setAttribute('aria-expanded',o)};
menuBtn.onclick=e=>{e.stopPropagation();setMenu(menuPop.hidden)};
menuPop.addEventListener('click',e=>{if(e.target.closest('button'))setMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#menuPop'))setMenu(false)});

// الكتاب والأوراق
const book=$('#book'),pgA=$('#pgA'),pgB=$('#pgB'),spreadEl=$('#spread'),PER=4;
const papers=[{title:'الورقة الأولى',html:'',gl:'',notes:[],drafts:{}}];let cur=0,sp=0;
const ar=n=>n.toLocaleString('ar-EG');
function stash(){const p=papers[cur];p.html=editor.innerHTML;if(window.brGet)p.dr=brGet();p.gl=gl.innerHTML;p.notes=notes.splice(0);p.drafts={};for(const k in draftNotes){p.drafts[k]=draftNotes[k];delete draftNotes[k]}p.notes.forEach(n=>n.remove())}
function load(i){cur=i;const p=papers[i];editor.innerHTML=p.html;if(window.brSet)brSet(p.dr||'');gl.innerHTML=p.gl;p.notes.forEach(n=>{paper.appendChild(n);notes.push(n)});Object.assign(draftNotes,p.drafts);editor.scrollTop=0;gl.style.transform=''}
function go(i){if(i!==cur){stash();load(i)}book.classList.remove('on')}
function addPaper(t){papers.push({title:t,html:'',gl:'',notes:[],drafts:{},dr:''});go(papers.length-1)}
function delPaper(i){
  if(papers.length<2)return;
  if(i===cur){notes.splice(0).forEach(n=>n.remove());for(const k in draftNotes)delete draftNotes[k];papers.splice(i,1);load(Math.max(0,i-1))}
  else{papers.splice(i,1);if(i<cur)cur--}
  renderBook();
}
const bkEdit=$('#bkEdit'),bkIn=bkEdit.querySelector('input');let editCb=null;
function openEdit(v,cb){bkIn.value=v;editCb=cb;bkEdit.hidden=false;bkIn.focus();bkIn.select()}
function closeEdit(){bkEdit.hidden=true;editCb=null}
$('#bkOk').onclick=()=>{const t=bkIn.value.trim(),f=editCb;closeEdit();if(t&&f)f(t)};
$('#bkNo').onclick=closeEdit;
bkIn.onkeydown=e=>{if(e.key==='Enter')$('#bkOk').onclick();if(e.key==='Escape')closeEdit()};
function editRib(b,it){openEdit(it.p.title,t=>{it.p.title=t;renderBook()})}
function ribbon(it){
  const b=document.createElement('div');
  if(it.add){
    b.className='rb add';b.textContent='＋ ورقة جديدة';
    b.onclick=()=>openEdit('',addPaper);
    return b;
  }
  const c=palette[it.i%6];
  b.className='rb'+(it.i===cur?' cur':'');b.style.setProperty('--c1',c[0]);b.style.setProperty('--c2',c[1]);
  b.innerHTML='<span class="rt"></span><i class="re" title="تعديل الاسم">✎</i><i class="rx">×</i>';b.firstChild.textContent=it.p.title;
  b.onclick=()=>{if(Date.now()-(spreadEl._sw||0)<350)return;go(it.i)};
  b.querySelector('.re').onclick=e=>{e.stopPropagation();editRib(b,it)};
  const x=b.lastChild;if(papers.length<2)x.style.display='none';
  x.onclick=e=>{e.stopPropagation();if(x.dataset.s)return delPaper(it.i);x.dataset.s=1;x.textContent='حذف؟';x.classList.add('sure');setTimeout(()=>{x.dataset.s='';x.textContent='×';x.classList.remove('sure')},2500)};
  return b;
}
function renderBook(){
  const items=papers.map((p,i)=>({p,i}));items.push({add:1});
  const per=PER*2,n=Math.ceil(items.length/per);sp=Math.max(0,Math.min(sp,n-1));
  pgA.textContent='';pgB.textContent='';
  items.slice(sp*per,sp*per+per).forEach((it,k)=>(k<PER?pgA:pgB).appendChild(ribbon(it)));
  pgA.dataset.n=ar(sp*2+1);pgB.dataset.n=ar(sp*2+2);
  $('#bkPrev').disabled=sp<=0;$('#bkNext').disabled=sp>=n-1;
  $('#bkInfo').textContent=ar(sp+1)+' / '+ar(n);
}
function flip(d){
  const n=Math.ceil((papers.length+1)/(PER*2));
  if(spreadEl._f||sp+d<0||sp+d>=n)return;spreadEl._f=1;
  const out=d>0?pgB:pgA,inn=d>0?pgA:pgB,a=d>0?90:-90;
  out.style.transformOrigin=d>0?'right center':'left center';
  inn.style.transformOrigin=d>0?'left center':'right center';
  out.style.zIndex=2;
  out.animate([{transform:'rotateY(0)'},{transform:'rotateY('+a+'deg)'}],{duration:230,easing:'ease-in'}).onfinish=()=>{
    sp+=d;renderBook();out.style.zIndex='';
    inn.animate([{transform:'rotateY('+(-a)+'deg)'},{transform:'rotateY(0)'}],{duration:260,easing:'ease-out'}).onfinish=()=>{spreadEl._f=0};
  };
}
let swX=null;const bkw=$('#bkwrap');
bkw.addEventListener('pointerdown',e=>{swX=e.clientX});
bkw.addEventListener('pointerup',e=>{
  if(swX===null)return;const dx=e.clientX-swX;swX=null;
  if(Math.abs(dx)>60){spreadEl._sw=Date.now();flip(dx>0?1:-1)}
});
bkw.addEventListener('pointercancel',()=>{swX=null});
$('#backBtn').onclick=()=>{if(devOn)devFinish();sp=Math.floor(cur/(PER*2));renderBook();closeEdit();book.classList.add('on')};
$('#bkClose').onclick=()=>{closeEdit();book.classList.remove('on')};
$('#bkNext').onclick=()=>flip(1);$('#bkPrev').onclick=()=>flip(-1);

// ===== الحفظ التلقائي =====
const SKEY='goldenPaper.v1';let saveOff=false,lastSave='';
const noteData=n=>({x:n.style.left,y:n.style.top,h:n.querySelector('.nt').innerHTML,m:n.classList.contains('mini'),d:n.style.display==='none'});
const clean=h=>h.replace(/<span class="dph"[^>]*><\/span>/g,'').replace(/<span class="gspark"[^>]*>[^<]*<\/span>/g,'').replace(/(class="[^"]*?)\s+reveal(?=[\s"])/g,'$1');
function packP(title,html,gl,list,drafts,dr){
  const dv=Object.values(drafts),dd={};
  for(const k in drafts)dd[k]=noteData(drafts[k]);
  return{title,dr:dr||'',html:clean(html),gl:clean(gl),notes:list.filter(n=>!dv.includes(n)).map(noteData),drafts:dd};
}
function snapshot(){
  return{v:1,cur,nid:nidc,
    tray:[...tray.querySelectorAll('.chip:not(.add)')].map(c=>[c.querySelector('.lb').textContent,c.dataset.shape,c.dataset.c1,c.dataset.c2]),
    ps:papers.map((p,i)=>i===cur?packP(p.title,editor.innerHTML,gl.innerHTML,notes,draftNotes,window.brGet?brGet():p.dr):packP(p.title,p.html,p.gl,p.notes,p.drafts,p.dr))};
}
function mkNote(nd,anchor){
  const n=openNote(anchor);
  n.style.left=nd.x;n.style.top=nd.y;n.querySelector('.nt').innerHTML=nd.h;
  n.classList.toggle('mini',!!nd.m);n.style.display=nd.d?'none':'';
  if(document.activeElement)document.activeElement.blur();
  return n;
}
function loadSaved(){
  const raw=localStorage.getItem(SKEY);if(!raw)return;
  const d=JSON.parse(raw);if(!d||!Array.isArray(d.ps)||!d.ps.length)return;
  localStorage.setItem(SKEY+'.bak',raw);
  if(Array.isArray(d.tray)&&d.tray.length){tray.querySelectorAll('.chip:not(.add)').forEach(c=>c.remove());d.tray.forEach(t=>tray.insertBefore(makeChip(...t),add))}
  nidc=d.nid||0;
  const c=Math.max(0,Math.min(d.cur|0,d.ps.length-1));
  papers.length=0;
  d.ps.forEach((s,i)=>{
    const p={title:s.title||'ورقة',html:s.html||'',gl:s.gl||'',notes:[],drafts:{},dr:s.dr||''};
    const mk=(nd,a)=>{const n=mkNote(nd,a);if(i!==c){n.remove();notes.splice(notes.indexOf(n),1)}return n};
    (s.notes||[]).forEach(nd=>p.notes.push(mk(nd)));
    for(const k in (s.drafts||{})){
      const a={dataset:{nid:k},getBoundingClientRect:()=>({left:0,right:0,top:0,bottom:0,width:0,height:0})};
      const n=mk(s.drafts[k],a);p.drafts[k]=n;p.notes.push(n);
    }
    papers.push(p);
  });
  cur=c;const p=papers[c];
  editor.innerHTML=p.html;gl.innerHTML=p.gl;
  Object.assign(draftNotes,p.drafts);p.notes=[];p.drafts={};
}
function saveNow(){
  if(saveOff||devOn)return;
  try{const j=JSON.stringify(snapshot());if(j!==lastSave){localStorage.setItem(SKEY,j);lastSave=j}}catch(e){try{const o=snapshot();o.ps.forEach(q=>delete q.dr);localStorage.setItem(SKEY,JSON.stringify(o))}catch(e2){}}
}
try{loadSaved()}catch(e){saveOff=true;console.error(e)}
setInterval(saveNow,1500);
addEventListener('pagehide',saveNow);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
;
// ===== الأصوات =====
(()=>{
let ac=null,on=true;
try{on=localStorage.getItem('goldenPaper.sound')!=='0'}catch(e){}
const ctx=()=>{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C()}if(ac.state==='suspended')ac.resume();return ac};
const out=(a,pan)=>{const g=a.createGain();let n=g;if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=pan||0;g.connect(p);n=p}n.connect(a.destination);return g};
function tone(f,d,o={}){const a=ctx();if(!a)return;const t=a.currentTime+(o.at||0),g=out(a,o.pan),os=a.createOscillator();
 os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);
 const v=o.v||.18;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 os.connect(g);os.start(t);os.stop(t+d+.05)}
const bell=(f,o={})=>{tone(f,1.1,{v:.16,...o});tone(f*2.76,.55,{v:.05,...o});tone(f*5.4,.25,{v:.025,...o})};
function swish(o={}){const a=ctx();if(!a)return;const t=a.currentTime,d=o.d||.22,n=a.createBuffer(1,a.sampleRate*d,a.sampleRate),b=n.getChannelData(0);
 for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=n;
 const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(o.f1||1200,t);f.frequency.exponentialRampToValueAtTime(o.f2||3800,t+d);
 const g=out(a,o.pan);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v||.22,t+d*.4);g.gain.linearRampToValueAtTime(0,t+d);
 s.connect(f);f.connect(g);s.start(t)}
const seq=(fs,step,fn)=>fs.forEach((f,i)=>fn(f,i*step));
const P=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5];
const S={
 menuBtn:()=>{tone(520,.16,{to:880,type:'triangle'});bell(1046,{at:.06,v:.1})},
 sndBtn:()=>bell(1318),
 trBtn:()=>seq([659.25,987.77],.08,(f,t)=>tone(f,.3,{at:t,type:'triangle'})),
 noteBtn:()=>{tone(300,.12,{to:200,type:'triangle',v:.25});tone(900,.2,{at:.05,v:.08})},
 devBtn:()=>{seq([392,587.33,783.99],.07,(f,t)=>tone(f,.25,{at:t,type:'triangle'}));swish({d:.25,f1:800,f2:2500,v:.1})},
 cancelBtn:()=>seq([523.25,392],.09,(f,t)=>tone(f,.25,{at:t,type:'triangle'})),
 backBtn:()=>{swish({d:.3,f1:600,f2:2200});bell(440,{at:.1,v:.12})},
 bkClose:()=>{swish({d:.3,f1:2500,f2:500});bell(329.6,{at:.05,v:.12})},
 tl:()=>swish({d:.14,pan:-.8,v:.14}),tr:()=>swish({d:.14,pan:.8,v:.14}),
 mvp:()=>tone(760,.07,{to:560,type:'square',v:.07}),
 mvn:()=>tone(560,.07,{to:760,type:'square',v:.07}),
 mvx:()=>bell(1174.7),
 bkOk:()=>seq([523.25,659.25,783.99,1046.5],.07,(f,t)=>bell(f,{at:t,v:.1})),
 bkNo:()=>tone(320,.22,{to:210,type:'triangle',v:.2}),
 nc:()=>tone(420,.1,{to:300,type:'triangle',v:.2}),
 mb:()=>tone(520,.12,{to:900,type:'triangle',v:.2}),
 add:()=>seq([1046.5,1318.5,1568,2093],.06,(f,t)=>tone(f,.35,{at:t,v:.1})),
 re:()=>tone(1500,.04,{type:'square',v:.06}),
 del:()=>{tone(180,.18,{to:90,type:'triangle',v:.3})}
};
const fb=el=>{const s=(el.textContent||el.getAttribute('aria-label')||el.title||'')+el.className;let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;bell(P[h%P.length],{v:.1})};
function play(el){
 if(el.classList.contains('chip')){
  if(el.classList.contains('add'))return S.add();
  const i=[...el.parentNode.querySelectorAll('.chip:not(.add)')].indexOf(el);bell(P[(i<0?0:i)%P.length]);return}
 if(el.classList.contains('re'))return S.re();
 if(el.classList.contains('nc'))return S.nc();
 if(el.classList.contains('mb'))return S.mb();
 if(el.classList.contains('bkf'))return;
 if(/حذف/.test(el.textContent)||el.classList.contains('nd'))return S.del();
 (S[el.id]||(()=>fb(el)))()}
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest&&e.target.closest('button,.chip');if(!el)return;
 if(el.id==='sndBtn'){on=!on;try{localStorage.setItem('goldenPaper.sound',on?'1':'0')}catch(_){}
  el.textContent=on?'🔊 الصوت':'🔇 الصوت';if(on)S.sndBtn();return}
 if(on)play(el)},true);
const sb=document.getElementById('sndBtn');if(sb&&!on)sb.textContent='🔇 الصوت';
// صوت تقليب الصفحة (أزرار + سحب)
const _f=window.flip;
if(typeof _f==='function')window.flip=function(d){if(on)swish({d:.28,pan:d>0?-.6:.6,f1:d>0?900:3000,f2:d>0?3200:900});return _f.apply(this,arguments)};
})();
;
(()=>{const up=r=>{(r.matches&&r.matches('.chip:not(.add)')?[r]:[]).concat([...(r.querySelectorAll?r.querySelectorAll('.chip:not(.add)'):[])]).forEach(c=>{if(!c.querySelector('.ic'))setIcon(c)})};
up(document);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1&&up(n)))).observe(document.body,{childList:true,subtree:true});
document.addEventListener('focusout',e=>{const c=e.target.closest&&e.target.closest('.chip:not(.add)');if(c)setIcon(c)});})();
;
(()=>{
const E=document.getElementById('editor'),P=document.getElementById('paper'),ov=document.getElementById('ov'),box=ov.firstChild,fan=document.getElementById('fan'),fly=document.getElementById('fly');
const nz=s=>s.replace(/[​]/g,'').replace(/[ةه]/g,'ه').replace(/[أإآ]/g,'ا');
const STY={'ملكي':'s-royal','ناري':'s-fire','هادي':'s-calm','دفتر':'s-note','نيون':'s-neon','عادي':''};
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h;return t.content.firstChild};
const btn=(c,i,l)=>'<span class="'+c+'" contenteditable="false" role="button" aria-label="'+l+'">'+i+'</span>';
const row=()=>'<div class="row"><div class="tx" contenteditable="true" data-ph="خطوة…"></div><button data-a="up">▲</button><button data-a="dn">▼</button><button data-a="rm">×</button></div>';
const MAKE={
 'تنبيه':()=>alHTML(),
 'تاريخ':()=>dtHTML(''),
 'تحفيز':()=>moHTML(),
 'عنوان':()=>'<div class="bt"></div>',
 'خطه':()=>'<div class="bx pl" contenteditable="false"><div class="row">🧭<div contenteditable="true" data-ph="اسم مختصر للخطة"></div><button data-a="del">×</button></div><div class="row">🎯<div contenteditable="true" data-ph="هدفي…"></div></div><div class="steps">'+row()+'</div><button data-a="add">＋</button></div>',
 'ترتيب':()=>'<div class="bx ord" contenteditable="false"><div class="hd gd"><i class="gi"></i><span class="ht">اسحب للترتيب<small>اشخط يمين أو يسار للمسح</small></span></div><div class="tx" contenteditable="true" data-ph="اكتب هنا…"></div></div>'
};
function caret(n,o){const r=document.createRange();r.setStart(n,o);r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r)}
// الأوامر المكتوبة
E.addEventListener('input',e=>{
 castle();
 const s=getSelection(),n=s.anchorNode,o=s.anchorOffset;
 if(!n||n.nodeType!==3||!E.contains(n)||n.parentElement.closest('.bx'))return;
 const b=n.data.slice(0,o);if(!/\s$/.test(b))return;
 let m=b.match(/(ستايل)\s+(\S+)\s$/);
 if(m&&nz(m[2]) in STY){
  const r=document.createRange();r.setStart(n,o-m[0].length);r.setEnd(n,o);r.deleteContents();
  const old=n.parentElement.closest('[class^="s-"]');
  if(old){r.setStartAfter(old);r.collapse(true)}
  const c=STY[nz(m[2])],t=document.createTextNode('​');
  if(c){const sp=document.createElement('span');sp.className=c;sp.appendChild(t);r.insertNode(sp)}else r.insertNode(t);
  return caret(t,1);
 }
 m=b.match(/(\S+)\s$/);if(!m)return;const w=nz(ALIAS[nz(m[1])]||m[1]);
 const r=document.createRange();r.setStart(n,o-m[0].length);r.setEnd(n,o);
 if(w==='مهمه'){r.deleteContents();const k=makeSpecial('task'),t=document.createTextNode('​ ');r.insertNode(t);r.insertNode(k);return caret(t,2)}
 if(w==='خلفيه'){r.deleteContents();localStorage.setItem('gp.castle',localStorage.getItem('gp.castle')==='1'?'0':'1');return castle()}
 if(!MAKE[w])return;
 r.deleteContents();const x=el(MAKE[w]()),t=document.createTextNode('​');r.insertNode(t);r.insertNode(x);if(x.classList.contains('bx'))t.data='\n\u200B';
 if(w==='عنوان'){x.appendChild(document.createTextNode('​'));caret(x.firstChild,1)}else{caret(t,1);const f=x.querySelector('[contenteditable=true]');if(f)f.focus()}
});
const show=h=>{box.className='';box.innerHTML=h;ov.hidden=false};
const close=()=>ov.hidden=true;
ov.onclick=e=>{if(e.target===ov)close()};
const say=(h,l,f)=>{show(h+'<br><button id="a">'+l+'</button><button id="z">إغلاق</button>');box.querySelector('#a').onclick=f;box.querySelector('#z').onclick=close};
// تاريخ: أيقونة تيفات + فقاعات دائرية + رسم الأرقام
const fmt=v=>v.slice(0,4)+' / '+v.slice(4,6)+' / '+v.slice(6);
const SV='<svg viewBox="0 0 24 24" fill="none" stroke="#2b3148" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M12 12.4l1.1 2.2 2.4.35-1.75 1.7.42 2.4L12 17.9l-2.17 1.15.42-2.4-1.75-1.7 2.4-.35z" fill="#2b3148" stroke="none"/></svg>';
const dtIn=v=>'<span class="di">'+SV+'</span>'+(/^\d{8}$/.test(v||'')?'<span class="dv">'+v.slice(0,4)+'<i>◆</i>'+v.slice(4,6)+'<i>◆</i>'+v.slice(6)+'</span>':'<span class="dv e">تاريخ</span>');
const dtHTML=v=>'<span class="xd dt" contenteditable="false" role="button" aria-label="تاريخ" data-r="2">'+dtIn(v)+'</span>';
const FP='M12 2.2c.9 3.6 5.2 5.6 5.2 10.6a5.2 5.2 0 0 1-10.4 0c0-2.1 1-3.4 2.2-4.5.1 2 .9 3 2 3.3-.7-3.7-.2-6.3 1-9.4z';
const moIn=()=>'<span class="di"><svg viewBox="0 0 24 24"><path d="'+FP+'" fill="#2b3148"/></svg></span><span class="dv e">تحفيز</span>';
const moHTML=()=>'<span class="xd mo" contenteditable="false" role="button" aria-label="تحفيز" data-r="2">'+moIn()+'</span>';
const alIn=()=>'<span class="di"><svg viewBox="0 0 24 24" fill="none" stroke="#2b3148" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" fill="#2b3148"/><path d="M10 21a2 2 0 0 0 4 0M12 3v2"/></svg></span><span class="dv e">تنبيه</span>';
const alHTML=()=>'<span class="xd al" contenteditable="false" role="button" aria-label="تنبيه" data-r="2">'+alIn()+'</span>';
const paint=x=>{x.dataset.r='2';if(x.classList.contains('mo')){x.className='xd mo';x.innerHTML=moIn()}else if(x.classList.contains('al')){x.className='xd al';x.innerHTML=alIn()}else x.innerHTML=dtIn(x.dataset.v)};
const upg=n=>{if(n.nodeType!==1)return;(n.matches('.dt,.mo,.al')?[n]:[]).concat([...n.querySelectorAll('.dt,.mo,.al')]).forEach(x=>{if(x.dataset.r!=='2')paint(x)})};
upg(E);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(upg))).observe(E,{childList:true,subtree:true});
const reco=(()=>{
const N=32;
const A=(cx,cy,rx,ry,a0,a1,n=14)=>Array.from({length:n+1},(_,i)=>{const t=(a0+(a1-a0)*i/n)*Math.PI/180;return{x:cx+rx*Math.cos(t),y:cy+ry*Math.sin(t)}});
const Ln=(...p)=>{const o=[];for(let i=0;i<p.length-1;i++)for(let k=0;k<8;k++)o.push({x:p[i][0]+(p[i+1][0]-p[i][0])*k/8,y:p[i][1]+(p[i+1][1]-p[i][1])*k/8});o.push({x:p[p.length-1][0],y:p[p.length-1][1]});return o};
function rs(strokes){const pts=[];strokes.forEach((s,i)=>s.forEach(p=>pts.push({x:p.x,y:p.y,id:i})));
 let L=0;for(let i=1;i<pts.length;i++)if(pts[i].id===pts[i-1].id)L+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
 const I=L/(N-1),out=[pts[0]];let D=0;
 for(let i=1;i<pts.length;i++){if(pts[i].id!==pts[i-1].id)continue;let d=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
  while(D+d>=I&&d>0){const t=(I-D)/d,q={x:pts[i-1].x+t*(pts[i].x-pts[i-1].x),y:pts[i-1].y+t*(pts[i].y-pts[i-1].y),id:pts[i].id};out.push(q);pts[i-1]=q;d=Math.hypot(pts[i].x-q.x,pts[i].y-q.y);D=0}
  D+=d}
 while(out.length<N)out.push({...pts[pts.length-1]});return out.slice(0,N)}
function nm(p){let a=1e9,b=1e9,c=-1e9,e=-1e9;p.forEach(q=>{a=Math.min(a,q.x);b=Math.min(b,q.y);c=Math.max(c,q.x);e=Math.max(e,q.y)});const s=Math.max(c-a,e-b)||1;let cx=0,cy=0;p=p.map(q=>({x:(q.x-a)/s,y:(q.y-b)/s,id:q.id}));p.forEach(q=>{cx+=q.x;cy+=q.y});cx/=p.length;cy/=p.length;return p.map(q=>({x:q.x-cx,y:q.y-cy,id:q.id}))}
function cd(a,b,s){const m=a.length,u=new Array(m).fill(false);let sum=0,i=s;do{let mi=-1,md=1e9;for(let j=0;j<m;j++)if(!u[j]){const d=Math.hypot(a[i].x-b[j].x,a[i].y-b[j].y);if(d<md){md=d;mi=j}}u[mi]=true;sum+=(1-((i-s+m)%m)/m)*md;i=(i+1)%m}while(i!==s);return sum}
function gd(a,b){const st=Math.floor(Math.pow(a.length,.5));let m=1e9;for(let i=0;i<a.length;i+=st)m=Math.min(m,cd(a,b,i),cd(b,a,i));return m}
const TP=[
[0,[A(.3,.5,.3,.5,-90,270,24)]],
[1,[Ln([.3,0],[.3,1])]],[1,[Ln([.38,0],[.26,1])]],[1,[Ln([.1,.22],[.32,0],[.32,1])]],[1,[Ln([.1,.22],[.32,0],[.32,1]),Ln([.08,1],[.56,1])]],
[2,[A(.3,.27,.26,.26,180,390,12).concat(Ln([.52,.4],[.05,1],[.6,1]))]],[2,[A(.3,.27,.26,.26,180,360,10).concat(Ln([.56,.27],[.05,1],[.6,1]))]],
[3,[A(.28,.25,.26,.25,200,450,12).concat(A(.28,.75,.3,.25,270,520,12))]],
[4,[Ln([.5,1],[.5,0],[.05,.65],[.65,.65])]],[4,[Ln([.12,0],[.06,.6],[.62,.6]),Ln([.48,.05],[.48,1])]],[4,[Ln([.1,0],[.1,.6],[.6,.6]),Ln([.45,0],[.45,1])]],
[5,[Ln([.56,0],[.14,0],[.1,.46]).concat(A(.3,.72,.3,.28,235,500,12))]],[5,[Ln([.14,0],[.1,.46]).concat(A(.3,.72,.3,.28,235,500,12)),Ln([.56,0],[.14,0])]],
[6,[Ln([.52,0],[.2,.3],[.07,.7]).concat(A(.3,.72,.25,.28,180,540,16))]],[6,[Ln([.45,0],[.08,.72]).concat(A(.3,.72,.25,.28,180,540,16))]],
[7,[Ln([.05,0],[.6,0],[.25,1])]],[7,[Ln([.05,0],[.6,0],[.25,1]),Ln([.18,.5],[.5,.5])]],
[8,[A(.3,.25,.22,.25,0,360,16),A(.3,.75,.28,.25,0,360,16)]],
[9,[A(.3,.28,.25,.28,0,360,16).concat(Ln([.55,.28],[.5,1]))]],[9,[A(.3,.28,.25,.28,0,360,16).concat(Ln([.55,.28],[.5,.7],[.2,1]))]]
];
const TPL=TP.map(([d,s])=>({d,p:nm(rs(s))}));
function reco(strokes){const all=strokes.reduce((a,s)=>a.concat(s),[]);if(all.length<4)return null;let L=0;strokes.forEach(s=>{for(let i=1;i<s.length;i++)L+=Math.hypot(s[i].x-s[i-1].x,s[i].y-s[i-1].y)});if(L<30)return null;
 const c=nm(rs(strokes)),r=TPL.map(t=>({d:t.d,s:gd(c,t.p)})).sort((a,b)=>a.s-b.s),b=r[0],o=r.find(x=>x.d!==b.d);return{d:b.d,s:b.s,g:o.s-b.s}}
return reco;
})();

const dp=el('<div id="dp" hidden></div>');document.body.appendChild(dp);
const PN=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5,1568,1760],ELM=['#7df9c9','#ffd25a','#c79bff','#a4e04f','#4cc2ff','#ff7a55','#a8e8ff'];
let AC;const blip=(f,d,v)=>{try{if(localStorage.getItem('goldenPaper.sound')==='0')return;const C=window.AudioContext||window.webkitAudioContext;AC=AC||new C();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+(d||.14));o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+(d||.14)+.05)}catch(e){}};
let S=null;
function closeP(){if(S){S.dead=1;clearTimeout(S.tm);removeEventListener('resize',S.rz)}S=null;dp.hidden=true;dp.innerHTML=''}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dp.hidden)closeP()});
dp.onclick=e=>{if(e.target===dp&&!S)closeP()};
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],MN=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
function card(x){
 const s=x.dataset.v,y=+s.slice(0,4),m=+s.slice(4,6),d=+s.slice(6),D=new Date(y,m-1,d),T=new Date(),n=Math.round((D-new Date(T.getFullYear(),T.getMonth(),T.getDate()))/864e5);
 const c=n===0?'⭐ اليوم':n===1?'غداً':n===-1?'أمس':n>0?'بعد '+n+' يوم':'قبل '+(-n)+' يوم';
 dp.hidden=false;dp.innerHTML='<div class="dcd"><small>◆ تاريخ محفوظ ◆</small><div class="wd">'+WD[D.getDay()]+'</div><div class="big">'+fmt(s)+'</div><div class="ar">'+d+' '+MN[m-1]+' '+y+'</div><div class="cd">'+c+'</div><div class="dpB"><button id="dcX">إغلاق</button><button id="dcR" class="dl">🗑 إزالة</button><button id="dcE" class="ok">✎ تعديل</button></div></div>';
 dp.querySelector('#dcX').onclick=closeP;
 dp.querySelector('#dcE').onclick=()=>{closeP();picker(x)};
 const r=dp.querySelector('#dcR');r.onclick=()=>{if(!r.dataset.s){r.dataset.s=1;r.textContent='متأكد؟';setTimeout(()=>{if(r.isConnected){delete r.dataset.s;r.textContent='🗑 إزالة'}},2500);return}delete x.dataset.v;paint(x);closeP()};
}
function date(x,edit){if(x.dataset.v&&!edit)card(x);else picker(x)}
function picker(x){
 const v=(x.dataset.v||'').padEnd(8,' ').split('').slice(0,8),sl=i=>'<span class="sl2" data-i="'+i+'"></span>';
 dp.hidden=false;
 dp.innerHTML='<canvas id="dpc"></canvas><div class="dpL"><div class="dpT">◆ التاريخ ◆</div><div class="dpP"><div class="dpG"><b>سنة</b><div class="dpS">'+[0,1,2,3].map(sl).join('')+'</div></div><i>◆</i><div class="dpG"><b>شهر</b><div class="dpS">'+[4,5].map(sl).join('')+'</div></div><i>◆</i><div class="dpG"><b>يوم</b><div class="dpS">'+[6,7].map(sl).join('')+'</div></div></div><div class="dpE"><input id="dpT" inputmode="numeric" autocomplete="off" placeholder="⌨️ أو اكتب التاريخ كامل: 2026/12/5" aria-label="التاريخ كامل"><button id="dpDel" type="button" aria-label="مسح رقم">⌫</button></div><div class="dpM"></div></div><div id="dpb"></div><div id="dpH"></div><div class="dpB"><button id="dpX">✕ إغلاق</button><button id="dpR">↺ مسح</button><button id="dpK" class="ok">✓ حفظ</button></div>';
 const cv=dp.querySelector('#dpc'),g=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),slots=[...dp.querySelectorAll('.sl2')],M=dp.querySelector('.dpM'),H=dp.querySelector('#dpH'),B=dp.querySelector('#dpb'),OK=dp.querySelector('#dpK');
 S={tr:[],pt:[],raw:[],cur:null,tgt:-1,frz:0,bs:[],cx:0,cy:0,R:100};const st=S;
 const msg=t=>{M.textContent=t||''},idle=()=>{H.innerHTML='<span>ارسم رقماً بإصبعك<br>أو المس فقاعة</span>'};
 const valid=()=>{const s=v.join(''),m=+s.slice(4,6),d=+s.slice(6);return /^\d{8}$/.test(s)&&m>=1&&m<=12&&d>=1&&d<=new Date(+s.slice(0,4),m,0).getDate()};
 const act=()=>st.tgt>=0?st.tgt:v.indexOf(' ');
 const refresh=()=>{const a=act();slots.forEach((e,i)=>{e.textContent=v[i].trim();e.classList.toggle('f',v[i]!==' ');e.classList.toggle('on',i===a)});OK.classList.toggle('rdy',valid())};
 const okD=(i,d)=>{if(v.slice(i+1).some(c=>c!==' ')){return(i===4&&d>1)||(i===6&&d>3)?'رقم غير صحيح لهذه الخانة':''}if(i===4&&d>1)return'الشهر من 01 إلى 12';if(i===5){const t=v[4];if(t==='1'&&d>2||t==='0'&&d===0)return'الشهر من 01 إلى 12'}if(i===6&&d>3)return'اليوم من 01 إلى 31';if(i===7){const t=v[6];if(t==='0'&&d===0||t==='3'&&d>1)return'اليوم من 01 إلى 31'}return''};
 const fl=(i,c)=>{const e=slots[i];e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
 const put=(i,d)=>{const m=okD(i,d);if(m){fl(i,'bad');msg(m);blip(180,.2,.15);return}v[i]=String(d);st.tgt=st.tgt>=0&&i<7?i+1:-1;msg('');refresh();fl(i,'pop');blip(PN[d],.16,.14)};
 const add=d=>{const i=act();if(i<0){msg('الخانات ممتلئة — المس خانة لتعديلها');return}put(i,d)};
 const hub=(t,bad)=>{H.innerHTML='<big'+(bad?' style="color:#ffb4a8;text-shadow:0 0 14px #ff6a4a"':'')+'>'+t+'</big>';clearTimeout(st.ht);st.ht=setTimeout(idle,900)};
 const size=()=>{cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;g.setTransform(dpr,0,0,dpr,0,0)};
 const lay=()=>{const W=innerWidth,p=dp.querySelector('.dpL').getBoundingClientRect(),b=dp.querySelector('.dpB').getBoundingClientRect(),t=p.bottom+8,u=b.top-8;
  st.cx=W/2;st.cy=(t+u)/2;st.R=Math.max(70,Math.min(W*.37,(u-t)/2-32,150));const sz=st.R<105?44:st.R<130?50:56,hs=Math.max(70,Math.min(150,2*(st.R-sz/2-6)));
  st.bs.forEach(o=>o.el.style.setProperty('--s',sz+'px'));H.style.cssText='left:'+(st.cx-hs/2)+'px;top:'+(st.cy-hs/2)+'px;width:'+hs+'px;height:'+hs+'px'};
 for(let d=0;d<10;d++){const e=el('<div class="bb" style="--e:'+ELM[d%7]+';--dl:'+(d*.17).toFixed(2)+'s"><i>'+d+'</i></div>');B.appendChild(e);const o={el:e,d,th:-Math.PI/2+d*Math.PI/5};st.bs.push(o);
  e.onpointerdown=ev=>{ev.preventDefault();st.grid=1;H.style.visibility='hidden';st.frz=1;const x0=ev.clientX,y0=ev.clientY;let mv=false;const gh=e.cloneNode(true);gh.className='bb gh';gh.style.left=gh.style.top='0';
   const hot=t=>{slots.forEach(s=>s.classList.toggle('hot',s===t))},at=q=>{const t=document.elementFromPoint(q.clientX,q.clientY);return t&&t.closest?t.closest('.sl2'):null};
   const m=q=>{if(!mv&&Math.hypot(q.clientX-x0,q.clientY-y0)>10){mv=true;dp.appendChild(gh)}if(mv){gh.style.transform='translate('+q.clientX+'px,'+(q.clientY-50)+'px)';hot(at(q))}};
   const u=q=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);gh.remove();hot(null);st.frz=0;if(q.type!=='pointerup')return;if(!mv)return add(d);const s=at(q);if(s)put(+s.dataset.i,d)};
   addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)}}
 slots.forEach(e=>e.onclick=()=>{const i=+e.dataset.i;st.tgt=i;msg('');refresh();blip(420,.08,.1)});
 dp.querySelector('#dpX').onclick=closeP;
 const T=dp.querySelector('#dpT');
 dp.querySelector('#dpDel').onclick=()=>{let i=st.tgt>=0&&v[st.tgt]!==' '?st.tgt:-1;if(i<0)for(let k=(st.tgt>=0?st.tgt:7);k>=0;k--)if(v[k]!==' '){i=k;break}if(i<0)return;v[i]=' ';st.tgt=i;T.value='';msg('');refresh();blip(300,.1,.1)};
 T.oninput=()=>{const t=T.value.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632),p=t.split(/\D+/).filter(Boolean);let d='';
  if(p.length>1)d=p[0].slice(0,4)+(p[1]?p[1].slice(0,2).padStart(2,'0'):'')+(p[2]?p[2].slice(0,2).padStart(2,'0'):'');else d=(p[0]||'').slice(0,8);
  v.splice(0,8,...d.padEnd(8,' ').slice(0,8).split(''));st.tgt=-1;msg('');refresh()};
 dp.querySelector('#dpR').onclick=()=>{v.fill(' ');st.tgt=-1;T.value='';msg('');refresh()};
 OK.onclick=()=>{if(!valid()){msg('التاريخ ناقص أو غير صحيح');blip(180,.2,.15);return}x.dataset.v=v.join('');paint(x);blip(1318,.4,.14);closeP()};
 const fin=()=>{const raw=st.raw;st.raw=[];const r=reco(raw);if(!r)return;if(r.s<1.6){hub(r.d);add(r.d)}else{hub('؟',1);msg('ما قدرت أقرأ الرقم، ارسمه أكبر وأوضح')}};
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);clearTimeout(st.tm);st.frz=1;const s={p:[{x:e.clientX,y:e.clientY,t:performance.now()}],live:1};st.tr.push(s);st.cur=s;st.raw.push([{x:e.clientX,y:e.clientY}])};
 cv.onpointermove=e=>{const s=st.cur;if(!s)return;const n=performance.now(),r=st.raw[st.raw.length-1],l=r[r.length-1];s.p.push({x:e.clientX,y:e.clientY,t:n});if(Math.hypot(e.clientX-l.x,e.clientY-l.y)>2)r.push({x:e.clientX,y:e.clientY});if(Math.random()<.5)st.pt.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*50-12,t:n})};
 cv.onpointerup=cv.onpointercancel=()=>{if(!st.cur)return;st.cur.live=0;st.cur=null;st.frz=0;st.tm=setTimeout(fin,650)};
 const LF=520,seg=(a,b)=>{g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
 const t0=performance.now();let rot=0,lt=t0,wasDirty=false;
 const tick=n=>{if(st.dead)return;const dt=Math.min(.05,(n-lt)/1000);lt=n;if(!st.frz)rot+=dt*.14;
  st.bs.forEach((o,i)=>{const p=Math.max(0,Math.min(1,(n-t0-i*95)/700)),e=1-Math.pow(1-p,3),q=p-1,eb=1+2.70158*q*q*q+1.70158*q*q,a=o.th+rot-(1-e)*2.4,r=st.R*e;o.el.style.visibility=p>0?'visible':'hidden';o.el.style.opacity=Math.min(1,p*3);let tx=st.cx+r*Math.cos(a),ty=st.cy+r*Math.sin(a);if(st.grid){const z=parseFloat(o.el.style.getPropertyValue('--s'))||52,gx=Math.min(z+18,(innerWidth-z-16)/4);tx=st.cx+(i%5-2)*gx;ty=st.cy+(i<5?-1:1)*(z*.5+12)}const k=st.grid?Math.min(1,dt*11):1;o.x=o.x===undefined?tx:o.x+(tx-o.x)*k;o.y=o.y===undefined?ty:o.y+(ty-o.y)*k;o.el.style.transform='translate('+o.x+'px,'+o.y+'px) scale('+(.25+.75*eb)+')'});
  st.tr=st.tr.filter(s=>{while(s.p.length&&n-s.p[0].t>LF)s.p.shift();return s.p.length||s.live});st.pt=st.pt.filter(q=>n-q.t<650);
  if(st.tr.length||st.pt.length||wasDirty){wasDirty=!!(st.tr.length||st.pt.length);g.clearRect(0,0,innerWidth,innerHeight);g.globalCompositeOperation='lighter';g.lineCap=g.lineJoin='round';
   st.tr.forEach(s=>{const p=s.p;for(let i=1;i<p.length;i++){const a=1-(n-p[i].t)/LF;if(a<=0)continue;const w=3+10*a;g.strokeStyle='rgba(120,220,255,'+.28*a+')';g.lineWidth=w*2.4;seg(p[i-1],p[i]);g.strokeStyle='rgba(255,214,120,'+.75*a+')';g.lineWidth=w*1.1;seg(p[i-1],p[i]);g.strokeStyle='rgba(255,255,255,'+a+')';g.lineWidth=w*.45;seg(p[i-1],p[i])}});
   st.pt.forEach(q=>{const k=(n-q.t)/650,a=1-k,x=q.x+q.vx*k,y=q.y+q.vy*k,z=2+4*a;g.fillStyle='rgba(255,236,170,'+a+')';g.beginPath();g.moveTo(x,y-z);g.lineTo(x+z*.6,y);g.lineTo(x,y+z);g.lineTo(x-z*.6,y);g.closePath();g.fill()});
   g.globalCompositeOperation='source-over'}
  requestAnimationFrame(tick)};
 st.rz=()=>{size();lay()};addEventListener('resize',st.rz);
 size();lay();idle();refresh();requestAnimationFrame(tick);
}
// تحفيز
function mot(x,edit){
 dp.hidden=false;
 if(edit||!x.dataset.t){
  dp.innerHTML='<div class="dcd mo2"><small>◆ اكتب كلاماً لنفسك ◆</small><textarea class="mta" maxlength="200" placeholder="مثلاً: أنت تگدر، كمّل…"></textarea><div class="dpB"><button id="mX">إلغاء</button><button id="mK" class="ok">✓ حفظ</button></div></div>';
  const ta=dp.querySelector('.mta');ta.value=x.dataset.t||'';setTimeout(()=>ta.focus(),60);
  dp.querySelector('#mX').onclick=()=>closeP();
  dp.querySelector('#mK').onclick=()=>{const t=ta.value.trim();if(t)x.dataset.t=t;else delete x.dataset.t;closeP();if(t)mot(x)}
 }else{
  const em=Array.from({length:7},()=>'<i class="em" style="left:'+(8+Math.random()*84).toFixed(0)+'%;animation-delay:'+(Math.random()*2.2).toFixed(2)+'s">◆</i>').join('');
  dp.innerHTML='<div class="dcd mo2"><small>◆ تحفيز ◆</small><div class="fl"><svg viewBox="0 0 24 24"><defs><linearGradient id="mfg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6a3a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><path d="'+FP+'" fill="url(#mfg)"/></svg></div><div class="mt"></div><div class="ar">أنت تگدر! كمّل 💪</div><div class="dpB" style="margin-top:18px"><button id="mX">إغلاق</button><button id="mE" class="ok">✎ تعديل</button></div>'+em+'</div>';
  dp.querySelector('.mt').textContent=x.dataset.t;
  dp.querySelector('#mX').onclick=()=>closeP();
  dp.querySelector('#mE').onclick=()=>mot(x,1);
  blip(659.25,.2,.12);setTimeout(()=>blip(987.77,.3,.12),90)
 }
}
// تنبيه
let marking=null;
const bells=()=>[...E.querySelectorAll('.al')];
const markOf=a=>a.dataset.id?[...E.querySelectorAll('.mk[data-id="'+a.dataset.id+'"]')]:[];
function sparks(k){const r=k.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;for(let i=0;i<8;i++){const p=el('<i class="spk">◆</i>');p.style.cssText='left:'+(r.left+Math.random()*r.width)+'px;top:'+(r.top+r.height*.4)+'px;--dx:'+((Math.random()-.5)*44).toFixed(0)+'px;animation-delay:'+(i*.07).toFixed(2)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),1600)}}
function flash(a){a.scrollIntoView({block:'center',behavior:'smooth'});const m=markOf(a),l=m.length?m:[a];l.forEach(k=>{k.classList.add('mk','on');setTimeout(()=>{k.classList.remove('on');if(k===a)k.classList.remove('mk')},2300)});setTimeout(()=>sparks(l[0]),500)}
function circles(a,list){fan.innerHTML='';list.forEach(([i,f])=>{const b=el('<button class="xb">'+i+'</button>');b.onclick=f;fan.appendChild(b)});const r=a.getBoundingClientRect();fan.hidden=false;fan.style.top=r.bottom+6+'px';fan.style.left=Math.max(8,Math.min(innerWidth-150,r.left-45))+'px'}
function settle(fn){let t;const done=()=>{E.removeEventListener('scroll',h);E._keep=0;fn()},h=()=>{clearTimeout(t);t=setTimeout(done,200)};E._keep=1;E.addEventListener('scroll',h);t=setTimeout(done,350)}
function menu(a){flash(a);settle(()=>circles(a,[
 ['↕',()=>{const go=d=>{const l=bells();a=l[(l.indexOf(a)+d+l.length)%l.length];fan.hidden=true;flash(a);settle(()=>circles(a,[['⬆',()=>go(-1)],['⬇',()=>go(1)],['✕',()=>fan.hidden=true]]))};circles(a,[['⬆',()=>go(-1)],['⬇',()=>go(1)],['✕',()=>fan.hidden=true]])}],
 ['✎',()=>{fan.hidden=true;startMark(a)}],
 ['☰',()=>{fan.hidden=true;index(0)}]]))}
function index(p){const l=bells(),n=Math.max(1,Math.ceil(l.length/6));show('<h3>فهرس التنبيهات</h3>'+l.slice(p*6,p*6+6).map((a,i)=>'<button data-i="'+(p*6+i)+'" style="display:block;width:95%"></button>').join('')+'<button id="pv">▶</button> '+(p+1)+'/'+n+' <button id="nx">◀</button>');
 box.querySelectorAll('[data-i]').forEach(b=>{const a=l[b.dataset.i];b.textContent='🔔 '+(markOf(a).map(k=>k.textContent).join(' ').slice(0,35)||'تنبيه '+(+b.dataset.i+1));b.onclick=()=>{close();flash(a)}});
 box.querySelector('#pv').onclick=()=>index(Math.max(0,p-1));box.querySelector('#nx').onclick=()=>index(Math.min(n-1,p+1))}
function mark(e){
 const c=document.caretRangeFromPoint?document.caretRangeFromPoint(e.clientX,e.clientY):(q=>{if(!q)return null;const r=document.createRange();r.setStart(q.offsetNode,q.offset);return r})(document.caretPositionFromPoint(e.clientX,e.clientY));
 if(!c||!E.contains(c.startContainer))return;
 if(!marking.s){marking.s=c;pinAt(e);step(2);return}
 let a=marking.s,b=c;if(a.compareBoundaryPoints(Range.START_TO_START,b)>0)[a,b]=[b,a];
 const r=document.createRange();r.setStart(a.startContainer,a.startOffset);r.setEnd(b.startContainer,b.startOffset);
 const id=marking.a.dataset.id||(marking.a.dataset.id='a'+Date.now());
 markOf(marking.a).forEach(k=>k.classList.remove('mk'));markOf(marking.a).forEach(k=>delete k.dataset.id);
 const w=document.createTreeWalker(E,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())if(r.intersectsNode(w.currentNode))ns.push(w.currentNode);
 ns.forEach(t=>{const s=t===r.startContainer?r.startOffset:0,f=t===r.endContainer?r.endOffset:t.length;if(f<=s||t.parentElement.closest('.al,.dt,.mo'))return;const q=document.createRange();q.setStart(t,s);q.setEnd(t,f);const k=document.createElement('span');k.className='mk';k.dataset.id=id;q.surroundContents(k)});
 const al=marking.a;stop();toast('✓ تم تحديد الكلام');blip(1046.5,.2,.12);setTimeout(()=>blip(1568,.3,.1),90);flash(al)}
function stop(){if(marking){if(marking.d)marking.d.remove();if(marking.sc)E.removeEventListener('scroll',marking.sc)}marking=null;fly.style.opacity=0;P.classList.remove('mkm');mkb.hidden=true}
const mkb=el('<div id="mkb" hidden><span class="ms"><i></i><i></i></span><b></b><button type="button"></button></div>');document.body.appendChild(mkb);
const mkT=mkb.querySelector('b'),mkX=mkb.querySelector('button');let mkTm;
function step(n){clearTimeout(mkTm);mkb.className='';mkb.hidden=false;[...mkb.querySelectorAll('.ms i')].forEach((d,k)=>d.classList.toggle('on',k<n));mkT.textContent=n===1?'المس بداية الكلام':'المس نهاية الكلام';mkX.textContent=n===1?'✕':'↩';mkX.onclick=()=>{if(n===1)stop();else{if(marking){if(marking.d)marking.d.remove();if(marking.sc)E.removeEventListener('scroll',marking.sc);marking.s=null;marking.d=null}step(1)}};if(navigator.vibrate)navigator.vibrate(12);blip(n===1?783.99:987.77,.14,.1)}
function startMark(a){marking={a};P.classList.add('mkm');fly.style.opacity=0;step(1)}
function pinAt(e){const er=E.getBoundingClientRect(),p=el('<span class="mkpin"></span>'),py=e.clientY-er.top+E.scrollTop;p.style.left=(e.clientX-er.left)+'px';p.style.top=(py-E.scrollTop)+'px';P.appendChild(p);marking.d=p;marking.sc=()=>{const y=py-E.scrollTop;p.style.top=y+'px';p.style.display=y<0||y>E.clientHeight?'none':''};E.addEventListener('scroll',marking.sc)}
function toast(t){mkb.className='ok';mkb.hidden=false;mkT.textContent=t;clearTimeout(mkTm);mkTm=setTimeout(()=>{mkb.hidden=true},1400)}
document.addEventListener('click',e=>{
 const t=e.target;
 if(marking&&E.contains(t)){e.preventDefault();return mark(e)}
 if(!e.composedPath().includes(fan)&&!t.closest('.al'))fan.hidden=true;
 if(!E.contains(t))return;
 let x;
 if(t.closest('.al'))return menu(t.closest('.al'));
 if(x=t.closest('.mo'))return mot(x);
 if(x=t.closest('.dt'))return date(x);
 const a=t.dataset.a;if(!a)return;const rw=t.closest('.row'),bx=t.closest('.bx');
 if(a==='add')bx.querySelector('.steps').appendChild(el(row()));
 if(a==='up'&&rw.previousElementSibling)rw.previousElementSibling.before(rw);
 if(a==='dn'&&rw.nextElementSibling)rw.nextElementSibling.after(rw);
 if(a==='rm')rw.remove();
 if(a==='del'){if(t.dataset.sure)bx.remove();else{t.dataset.sure=1;t.textContent='؟';t.style.background='#c0392b';t.style.color='#fff';setTimeout(()=>{if(t.isConnected){delete t.dataset.sure;t.textContent='×';t.style.background=t.style.color=''}},3000)}}
});
// ترتيب: الكتلة تنحط بين أي سطرين والكلام يترتب حواليها • الشخط يمين/يسار يمسح
E.addEventListener('pointerdown',e=>{
 const h=e.target.closest('.ord .hd');if(!h)return;e.preventDefault();
 const b=h.parentElement,x=e.clientX,y=e.clientY,br=b.getBoundingClientRect(),offX=x-br.left,offY=y-br.top;
 let g=null,ph=null,cx=x,cy=y,timer=0;
 const blank=n=>n&&n.nodeType===3&&!n.data.replace(/​/g,'');
 const near=(n,k)=>{let s=n[k];while(blank(s))s=s[k];return s};
 // بدايات السطور الظاهرة حاليًا (مع تجاهل الكتلة المسحوبة ومكانها المؤقت)
 function slots(){
  const units=[];
  (function walk(p){p.childNodes.forEach(n=>{
   if(n===b||n===ph)return;
   if(n.nodeType===3){const re=/[^\s​]+/g;let m;while((m=re.exec(n.data))){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const q=r.getClientRects()[0];if(q)units.push({n,o:m.index,t:q.top,b:q.bottom})}}
   else if(n.nodeType===1){if(n.matches('[contenteditable="false"],.bt')){const q=n.getBoundingClientRect();if(q.height)units.push({n,t:q.top,b:q.bottom})}else walk(n)}
  })})(E);
  const lines=[];
  units.forEach(u=>{const l=lines[lines.length-1];if(l&&(u.t+u.b)/2<l.b)l.b=Math.max(l.b,u.b);else lines.push({u,t:u.t,b:u.b})});
  const out=lines.map(l=>{
   const r=document.createRange();
   if(l.u.o!==undefined)r.setStart(l.u.n,l.u.o);else r.setStartBefore(l.u.n);
   if(r.startContainer!==E){let top=l.u.n;while(top.parentNode!==E)top=top.parentNode;if(top!==l.u.n)r.setStartBefore(top)}
   r.collapse(true);return{y:l.t,r}});
  const end=document.createRange();end.selectNodeContents(E);end.collapse(false);
  out.push({y:lines.length?lines[lines.length-1].b:E.getBoundingClientRect().top,r:end});
  return out;
 }
 function place(){
  const p=ph.getBoundingClientRect();
  if(ph.isConnected&&cy>=p.top&&cy<=p.bottom)return;
  let best=null,d=1e9;slots().forEach(s=>{const k=Math.abs(s.y-cy);if(k<d){d=k;best=s}});
  ph.remove();best.r.insertNode(ph);
 }
 function lift(){
  g=b.cloneNode(true);
  const z=(+getComputedStyle(document.documentElement).getPropertyValue('--z')||1);
  g.style.cssText='position:fixed;z-index:9999;pointer-events:none;margin:0;opacity:.93;zoom:'+z+';width:'+br.width/z+'px;left:'+br.left/z+'px;top:'+br.top/z+'px';
  document.body.appendChild(g);
  ph=document.createElement('span');ph.className='dph';ph.contentEditable='false';
  ph.style.cssText='display:block;width:100%;margin:6px 0;height:'+Math.min(br.height/z,90)+'px';
  b.before(ph);b.style.display='none';
  timer=setInterval(()=>{const r=E.getBoundingClientRect(),d=cy<r.top+45?-12:cy>r.bottom-45?12:0;if(d){const s=E.scrollTop;E.scrollTop+=d;if(E.scrollTop!==s)place()}},30);
 }
 const mv=e=>{
  cx=e.clientX;cy=e.clientY;
  if(!g){if(Math.hypot(cx-x,cy-y)<6)return;lift()}
  const z=+g.style.zoom||1;g.style.left=(cx-offX)/z+'px';g.style.top=(cy-offY)/z+'px';
  if(Math.abs(cy-y)>30||Math.abs(cx-x)<60)place();
 };
 const up=e=>{
  removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  if(!g)return;
  clearInterval(timer);g.remove();b.style.display='';
  const dx=e.clientX-x,dy=e.clientY-y;
  if(e.type!=='pointerup'){ph.remove();return}
  const del=Math.abs(dx)>110&&Math.abs(dy)<50;
  const p=near(b,'previousSibling'),n=near(b,'nextSibling');
  const inline=k=>k&&!(k.nodeType===1&&k.matches('div'));
  // إذا خروج الكتلة راح يلزق سطرين ببعض، خلّي بينهم سطر جديد
  if(inline(p)&&inline(n)&&!/\n[​ ]*$/.test(p.textContent)&&!/^[​ ]*\n/.test(n.textContent))b.before(document.createTextNode('\n'));
  if(del){b.remove();ph.remove()}else ph.replaceWith(b);
  E.normalize();
 };
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
});
// مسح الكل (ضغطتين للتأكيد)
const clr=document.getElementById('clrBtn');let ct;
clr.onclick=e=>{if(!clr.dataset.sure){e.stopPropagation();clr.dataset.sure=1;clr.textContent='⚠️ اضغط مرة ثانية للمسح';clearTimeout(ct);ct=setTimeout(()=>{delete clr.dataset.sure;clr.textContent='🗑️ مسح الكل'},3000);return}
 delete clr.dataset.sure;clr.textContent='🗑️ مسح الكل';fan.hidden=true;E.innerHTML='';E.dispatchEvent(new Event('input',{bubbles:true}))};
// المس تحت الخطة/الترتيب لتكتب بعدها
E.addEventListener('click',e=>{if(e.target!==E)return;let l=E.lastChild;if(!l||l.nodeType!==3){l=document.createTextNode('\n\u200B');E.appendChild(l)}caret(l,l.length)});
// Enter يخرج من العنوان
E.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const n=getSelection().anchorNode,h=n&&(n.nodeType===3?n.parentElement:n).closest('.bt');if(!h)return;e.preventDefault();const t=document.createTextNode('\n\u200B');h.after(t);caret(t,2)});
E.addEventListener('beforeinput',e=>{if(e.inputType!=='insertParagraph')return;const n=getSelection().anchorNode,h=n&&(n.nodeType===3?n.parentElement:n).closest('.bt');if(!h)return;e.preventDefault();const t=document.createTextNode('\n\u200B');h.after(t);caret(t,2)});
// مسح الرموز والعنوان مثل النص
E.addEventListener('beforeinput',e=>{
 if(e.inputType!=='deleteContentBackward')return;
 const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return;
 let n=s.anchorNode,o=s.anchorOffset;const z=t=>!t.replace(/[\u200B\n]/g,'');
 const at=n.nodeType===3?n.parentElement:n,h=at.closest('.bt');
 const drop=x=>{e.preventDefault();e.stopImmediatePropagation();if(x.matches('.al'))markOf(x).forEach(k=>{k.classList.remove('mk','on');delete k.dataset.id});const t=document.createTextNode('\u200B');x.replaceWith(t);caret(t,1);fan.hidden=true;fly.style.opacity=0;castle()};
 if(h&&z(h.textContent))return drop(h);
 let prev;
 if(n.nodeType===3){if(!z(n.data.slice(0,o)))return;prev=n.previousSibling}else prev=n.childNodes[o-1];
 let c=n;
 while(true){
  while(prev&&prev.nodeType===3&&z(prev.data))prev=prev.previousSibling;
  if(prev)break;
  c=c.nodeType===3&&c.parentNode===E?null:c.parentNode;
  if(!c||c===E||c.matches('.bt,.bx,.bx *'))return;
  prev=c.previousSibling;
 }
 if(prev.nodeType===1&&(prev.matches('.al,.dt,.mo')||prev.matches('.bt')&&z(prev.textContent)))drop(prev);
},true);
// العنوان الطائر
let last=0,tm;
E.addEventListener('scroll',()=>{if(!E._keep)fan.hidden=true;const top=E.getBoundingClientRect().top,down=E.scrollTop>last;last=E.scrollTop;if(!down||marking)return;
 const gone=[...E.querySelectorAll('.bt')].filter(h=>h.getBoundingClientRect().bottom<top+10);const h=gone.pop();
 if(h&&E._h!==h){E._h=h;fly.textContent=h.textContent;fly.style.cssText='transition:none;opacity:1;top:'+(top+6)+'px';clearTimeout(tm);tm=setTimeout(()=>{fly.style.transition='opacity 1.5s';fly.style.opacity=0},1500)}
 if(!h)E._h=null});
var _castle=function(){};function castle(){return _castle.apply(this,arguments)}
(()=>{
// ===== خلفية القصر الملحمية: رسوم متحركة + صوت (كل سطر = بناء القصر) =====
const cv=document.createElement('canvas');cv.id='castle';P.appendChild(cv);
let ck='';
const TOTAL=90;
const CS={W:0,H:0,s:1,dpr:1,sx:0,sy:0,gy:0,yr:0,L:null,g:cv.getContext('2d'),prog:0,target:0,n:0,t:0,last:0,run:false,raf:0,on:false,cel:false,ban:-99,em:0,pulse:0,parts:[],q:[],motes:[],leaves:[],birds:[],clouds:[],nextFW:0,WIN:[]};
const FLAGS=[[200,21,15],[112,81,11],[288,81,11],[53,133,9],[347,133,9]];
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const prng=seed=>()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const ext=y=>y>=172?[36,364]:y>=128?[92,308]:y>=104?[156,244]:[176,224];
const easeBack=x=>1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2);
function star(g,x,y,r,a){g.save();g.translate(x,y);g.rotate(a||0);g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*.18,-r*.18,r,0);g.quadraticCurveTo(r*.18,r*.18,0,r);g.quadraticCurveTo(-r*.18,r*.18,-r,0);g.quadraticCurveTo(-r*.18,-r*.18,0,-r);g.fill();g.restore()}
function ridge(g,W,H,base,amp,f1,f2,ph,c1,c2){
 const gr=g.createLinearGradient(0,base-amp,0,base+amp*1.6);gr.addColorStop(0,c1);gr.addColorStop(1,c2);
 g.fillStyle=gr;g.beginPath();g.moveTo(0,H);
 for(let x=0;x<=W+6;x+=6)g.lineTo(x,base-amp*(.55+.45*Math.sin(x*f1+ph)+.25*Math.sin(x*f2+ph*2.3)));
 g.lineTo(W+6,H);g.closePath();g.fill()}
function cloudSprite(){
 const c=mk(220,90),g=c.getContext('2d');
 const blob=(x,y,r)=>{const gr=g.createRadialGradient(x,y-r*.2,r*.1,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.7,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 blob(60,52,30);blob(100,40,38);blob(140,50,32);blob(172,58,24);blob(40,62,22);blob(110,62,34);return c}

// ---------- رسم القصر (إحداثيات 400×300) ----------
function paintCastle(g){
 const SL='#f6edd6',SM='#e6d8b6',SD='#c4af86',LN='rgba(105,80,40,.27)',RF='#4f65a4',RD='#34437c',GD='#dcb45c',WN=[];
 CS.WIN=WN;
 const body=(x,y,w,h)=>{
  const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,SL);gr.addColorStop(.55,SM);gr.addColorStop(1,SD);
  g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.strokeStyle=LN;g.lineWidth=.6;g.beginPath();
  let r=0;for(let yy=y+7;yy<y+h;yy+=7,r++){g.moveTo(x,yy);g.lineTo(x+w,yy);for(let xx=x+((r&1)?6:0);xx<x+w;xx+=12){g.moveTo(xx,yy);g.lineTo(xx,Math.min(yy+7,y+h))}}
  g.stroke()};
 const cren=(x,y,w)=>{const n=Math.max(1,Math.floor(w/10)),mw=(w-(n-1)*4)/n;for(let i=0;i<n;i++)body(x+i*(mw+4),y-7,mw,7);g.fillStyle=GD;g.fillRect(x-1,y-1.5,w+2,2.4)};
 const roof=(cx,by,hw,h)=>{
  const gr=g.createLinearGradient(cx-hw,0,cx+hw,0);gr.addColorStop(0,'#7a90cc');gr.addColorStop(.5,RF);gr.addColorStop(1,RD);
  g.fillStyle=gr;g.beginPath();g.moveTo(cx-hw-4,by);g.quadraticCurveTo(cx-hw*.35,by-h*.55,cx,by-h);g.quadraticCurveTo(cx+hw*.35,by-h*.55,cx+hw+4,by);g.quadraticCurveTo(cx,by+4,cx-hw-4,by);g.fill();
  g.strokeStyle='rgba(20,30,70,.28)';g.lineWidth=.7;g.beginPath();
  for(let i=1;i<5;i++){const t=i/5,yy=by-h*t*.92,ww=(hw+3)*(1-t);g.moveTo(cx-ww,yy);g.quadraticCurveTo(cx,yy+3,cx+ww,yy)}g.stroke();
  g.strokeStyle=GD;g.lineWidth=2;g.beginPath();g.moveTo(cx-hw-4,by);g.quadraticCurveTo(cx,by+4,cx+hw+4,by);g.stroke();
  g.fillStyle=GD;g.beginPath();g.arc(cx,by-h-1,2.4,0,7);g.fill()};
 const win=(x,y,w,h)=>{
  g.fillStyle='#3a3558';g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w/2);g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h);g.closePath();g.fill();
  g.strokeStyle=GD;g.lineWidth=1.2;g.stroke();
  g.strokeStyle='rgba(220,180,92,.6)';g.lineWidth=.6;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.moveTo(x,y+h*.58);g.lineTo(x+w,y+h*.58);g.stroke();
  WN.push([x,y,w,h])};
 // سور
 body(36,200,328,50);cren(36,200,328);
 for(const x of[80,148,248,316])win(x,218,6,14);
 // أبراج خارجية
 for(const x of[36,330]){body(x,172,34,78);g.fillStyle=GD;g.fillRect(x,172,34,2.4);g.fillRect(x,200,34,1.8);win(x+13,186,8,16);roof(x+17,172,22,38)}
 // أبراج وسطى
 for(const x of[92,268]){body(x,128,40,122);g.fillStyle=GD;g.fillRect(x,128,40,2.6);g.fillRect(x,168,40,1.8);g.fillRect(x,214,40,1.8);win(x+16,146,8,18);win(x+16,182,8,18);roof(x+20,128,27,46)}
 // الحصن
 body(156,104,88,146);cren(156,104,88);
 g.fillStyle=GD;g.fillRect(156,104,88,2.6);g.fillRect(156,160,88,1.8);g.fillRect(156,206,88,1.8);
 body(176,60,48,46);g.fillStyle=GD;g.fillRect(176,60,48,2.4);
 win(195,72,10,20);roof(200,60,33,38);
 win(168,122,11,22);win(221,122,11,22);win(194,128,12,28);win(166,172,9,18);win(225,172,9,18);
 g.fillStyle=GD;g.fillRect(190,160,20,3);
 // رايات
 for(const bx of[171,219]){g.fillStyle='#3f6fc0';g.beginPath();g.moveTo(bx,208);g.lineTo(bx+10,208);g.lineTo(bx+10,240);g.lineTo(bx+5,235);g.lineTo(bx,240);g.closePath();g.fill();g.strokeStyle=GD;g.lineWidth=1;g.stroke();g.fillStyle=GD;g.beginPath();g.moveTo(bx+5,216);g.lineTo(bx+8,222);g.lineTo(bx+5,228);g.lineTo(bx+2,222);g.closePath();g.fill()}
 // البوابة
 g.fillStyle='#2f2a4a';g.beginPath();g.moveTo(186,250);g.lineTo(186,230);g.arc(200,230,14,Math.PI,0);g.lineTo(214,250);g.closePath();g.fill();
 const gg=g.createLinearGradient(0,216,0,250);gg.addColorStop(0,'rgba(255,200,110,0)');gg.addColorStop(1,'rgba(255,200,110,.6)');g.fillStyle=gg;g.fill();
 g.strokeStyle=GD;g.lineWidth=2;g.stroke();
 g.save();g.clip();g.strokeStyle='rgba(220,180,92,.75)';g.lineWidth=.9;g.beginPath();
 for(let x=188;x<214;x+=4){g.moveTo(x,214);g.lineTo(x,250)}for(let y=222;y<250;y+=6){g.moveTo(186,y);g.lineTo(214,y)}g.stroke();g.restore();
 g.fillStyle='rgba(80,60,30,.18)';g.fillRect(36,246,328,4)}

// ---------- طبقات المشهد الثابتة ----------
function build(){
 const{W,H,s,dpr}=CS,gy=H-50*s,R=prng(11),L={};
 CS.gy=gy;CS.sx=W/2-200*s;CS.sy=H-300*s;
 let c=mk(W*dpr,H*dpr),g=c.getContext('2d');g.scale(dpr,dpr);
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#bcd9f0');gr.addColorStop(.4,'#e4eef2');gr.addColorStop(.72,'#fbeccb');gr.addColorStop(1,'#f8d98d');
 g.fillStyle=gr;g.fillRect(0,0,W,H);L.bg=c;
 c=mk(W*dpr,H*dpr);g=c.getContext('2d');g.scale(dpr,dpr);
 ridge(g,W,H,gy-100*s,44*s,1/(75*s),1/(26*s),1.3,'rgba(171,196,226,.9)','rgba(212,226,238,.95)');
 ridge(g,W,H,gy-62*s,36*s,1/(60*s),1/(21*s),4.1,'#9fbcd6','#c8dae2');
 ridge(g,W,H,gy-30*s,22*s,1/(48*s),1/(17*s),2.2,'#8fb8a2','#bcd9ab');L.mtn=c;
 c=mk(W*dpr,H*dpr);g=c.getContext('2d');g.scale(dpr,dpr);
 const x0=W/2-205*s,x1=W/2+205*s;
 g.beginPath();g.moveTo(-10,H+5);g.lineTo(-10,gy+40*s);g.bezierCurveTo(x0*.45,gy+34*s,x0*.8,gy+3*s,Math.max(x0,0),gy+1*s);
 g.lineTo(Math.min(x1,W),gy+1*s);g.bezierCurveTo(x1+(W-x1)*.2,gy+3*s,x1+(W-x1)*.55,gy+34*s,W+10,gy+40*s);g.lineTo(W+10,H+5);g.closePath();
 gr=g.createLinearGradient(0,gy,0,H);gr.addColorStop(0,'#b9e09a');gr.addColorStop(.5,'#74b270');gr.addColorStop(1,'#4f9461');g.fillStyle=gr;g.fill();
 g.save();g.clip();
 g.fillStyle='rgba(255,255,230,.13)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(R()*W,gy+(8+R()*38)*s,(40+R()*70)*s,(3+R()*4)*s,0,0,7);g.fill()}
 g.strokeStyle='rgba(40,100,60,.35)';g.lineWidth=1;g.beginPath();
 for(let i=0;i<70;i++){const x=R()*W,y=gy+(5+R()*44)*s;g.moveTo(x,y);g.lineTo(x-2*s,y-5*s);g.moveTo(x,y);g.lineTo(x+2*s,y-4*s)}g.stroke();
 const fc=['#ffffff','#ffd1e6','#fff2a0','#cfe8ff'];
 for(let i=0;i<46;i++){g.fillStyle=fc[i%4];g.beginPath();g.arc(R()*W,gy+(6+R()*42)*s,1.4*s,0,7);g.fill()}
 g.restore();
 g.fillStyle='rgba(60,45,20,.22)';g.beginPath();g.ellipse(W/2,gy+3*s,172*s,7*s,0,0,7);g.fill();
 gr=g.createLinearGradient(0,gy,0,H);gr.addColorStop(0,'#f2e5bf');gr.addColorStop(1,'#dcc790');g.fillStyle=gr;
 g.beginPath();g.moveTo(W/2-10*s,gy);g.lineTo(W/2+10*s,gy);g.lineTo(W/2+42*s,H+2);g.lineTo(W/2-42*s,H+2);g.closePath();g.fill();
 g.fillStyle='rgba(120,95,50,.22)';for(let i=0;i<9;i++){const u=R(),y=gy+(4+u*46)*s;g.beginPath();g.ellipse(W/2+(R()-.5)*(20+u*50)*s,y,(2+u*3)*s,(1+u*1.4)*s,0,0,7);g.fill()}
 L.hill=c;
 c=mk(W*dpr,H*dpr);g=c.getContext('2d');g.scale(dpr,dpr);
 const tree=(x,y,k)=>{g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(x,y+2*k,16*k,4*k,0,0,7);g.fill();g.fillStyle='#7a5a3a';g.fillRect(x-2.5*k,y-16*k,5*k,18*k);
  for(const[ox,oy,r,col]of[[-9,-24,12,'#5ea664'],[9,-24,12,'#4f9a5c'],[0,-33,14,'#74b873'],[0,-22,13,'#62ad68']]){const q=g.createRadialGradient(x+(ox-3)*k,y+(oy-4)*k,1,x+ox*k,y+oy*k,r*k);q.addColorStop(0,'#a6d98a');q.addColorStop(1,col);g.fillStyle=q;g.beginPath();g.arc(x+ox*k,y+oy*k,r*k,0,7);g.fill()}};
 tree(W*.06,gy+34*s,1.05*s);tree(W*.94,gy+34*s,1.05*s);
 if(W>520){tree(W*.15,gy+22*s,.8*s);tree(W*.85,gy+22*s,.8*s)}
 L.front=c;
 const cas=mk(400*s*dpr,300*s*dpr),cg=cas.getContext('2d');cg.scale(s*dpr,s*dpr);paintCastle(cg);L.cas=cas;L.cloud=cloudSprite();
 CS.L=L;
 CS.clouds=[];for(let i=0;i<7;i++)CS.clouds.push({x:R()*(W+300),y:H*(.03+.34*R()),k:.55+R()*.8,v:5+R()*10,a:.55+.4*R()});
 CS.motes=[];for(let i=0;i<28;i++)CS.motes.push({x:R()*W,y:R()*H,r:(1.5+R()*2.5)*Math.max(.8,s),sp:6+R()*12,ph:R()*6.3});
 CS.leaves=[];const lc=['#8fc47a','#c9d56a','#e8b94a'];for(let i=0;i<7;i++)CS.leaves.push({x:R()*W,y:H*(.1+.5*R()),v:22+R()*26,ph:R()*6.3,rot:R()*6.3,sz:(4+R()*3)*Math.max(.8,s),c:lc[i%3]});
 CS.birds=[];for(let i=0;i<3;i++)CS.birds.push({x:R()*(W+80),y:H*(.1+.22*R()),v:16+R()*10,sz:6+R()*3,ph:R()*6.3})}
function fit(force){
 const r=cv.getBoundingClientRect();if(r.width<20||r.height<20)return false;
 const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(r.width),H=Math.round(r.height);
 if(!force&&CS.L&&W===CS.W&&H===CS.H&&dpr===CS.dpr)return true;
 CS.W=W;CS.H=H;CS.dpr=dpr;cv.width=W*dpr;cv.height=H*dpr;CS.s=Math.min(W/400,H*.62/300);build();return true}
try{new ResizeObserver(()=>{if(CS.on)fit()}).observe(P)}catch(e){}

// ---------- الجسيمات ----------
function dust(){const[a,b]=ext(CS.yr);CS.parts.push({k:'d',x:CS.sx+(a+Math.random()*(b-a))*CS.s,y:CS.sy+CS.yr*CS.s,vx:(Math.random()-.5)*40,vy:-20-Math.random()*50,l:0,m:.7+Math.random()*.6,r:1.2+Math.random()*2.4})}
function burst(x,y){
 const cols=['#ff9f1a','#00b894','#8e5cff','#1e88e5','#ff5a36','#e6a800'],c1=cols[Math.random()*6|0],c2=cols[Math.random()*6|0],sp=Math.max(.9,CS.s);
 for(let i=0;i<36;i++){const a=i/36*Math.PI*2,v=(95+Math.random()*25)*sp;CS.parts.push({k:'f',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:1.3+Math.random()*.4,r:2.6,c:i%2?c1:c2})}
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2+.2,v=55*sp;CS.parts.push({k:'f',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:1.1,r:2.2,c:'#ffb300'})}
 CS.parts.push({k:'s',x,y,l:0,m:.5,r:16*sp})}
function fwLaunch(){sfxPop();const x=CS.W*(.2+Math.random()*.6),y=CS.H*(.1+Math.random()*.28);CS.q.push({at:CS.t+.38,fn:()=>burst(x,y)})}

// ---------- الرسم ----------
function draw(dt){
 const{W,H,s,dpr,L}=CS,g=CS.g,t=CS.t,k=Math.max(.8,s);
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
 // تقدّم البناء
 const d=CS.target-CS.prog;
 if(Math.abs(d)>1e-4){const st=Math.max(Math.abs(d)*Math.min(1,dt*2.2),dt*.02);CS.prog+=Math.sign(d)*Math.min(Math.abs(d),st)}
 CS.yr=254-CS.prog*258;CS.pulse=Math.max(0,CS.pulse-dt*2.6);
 const building=Math.abs(CS.target-CS.prog)>.002||CS.pulse>.02;
 if(CS.target>=1&&CS.prog>=.995&&!CS.cel){CS.cel=true;CS.ban=t;sfxDone();for(let i=0;i<6;i++)CS.q.push({at:t+.5+i*.75,fn:fwLaunch});CS.nextFW=t+9}
 if(CS.target<1)CS.cel=false;
 if(CS.cel&&t>CS.nextFW){CS.nextFW=t+6+Math.random()*5;fwLaunch()}
 if(CS.q.length)CS.q=CS.q.filter(o=>{if(o.at<=t){o.fn();return false}return true});
 // سماء + شمس
 g.drawImage(L.bg,0,0,W,H);
 const ux=W*.78,uy=H*.17,pr=1+.04*Math.sin(t*1.4);
 let gr=g.createRadialGradient(ux,uy,0,ux,uy,150*k*pr);gr.addColorStop(0,'rgba(255,250,215,.95)');gr.addColorStop(.25,'rgba(255,236,170,.55)');gr.addColorStop(1,'rgba(255,230,160,0)');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,240,180,.13)';
 for(let i=0;i<9;i++){const a=t*.05+i*Math.PI*2/9;g.beginPath();g.moveTo(ux,uy);g.lineTo(ux+Math.cos(a-.07)*(W+H),uy+Math.sin(a-.07)*(W+H));g.lineTo(ux+Math.cos(a+.07)*(W+H),uy+Math.sin(a+.07)*(W+H));g.closePath();g.fill()}
 g.fillStyle='#fff8dc';g.beginPath();g.arc(ux,uy,19*k,0,7);g.fill();
 g.drawImage(L.mtn,0,0,W,H);
 // غيوم
 for(const c of CS.clouds){const x=((c.x+t*c.v)%(W+320))-160;g.globalAlpha=c.a;g.drawImage(L.cloud,x,c.y,220*c.k*k*.8,90*c.k*k*.8)}g.globalAlpha=1;
 // طيور
 g.strokeStyle='rgba(70,85,120,.55)';g.lineWidth=1.2*k;
 for(const b of CS.birds){const x=((b.x+t*b.v)%(W+80))-40,y=b.y+Math.sin(t*.8+b.ph)*8,w=b.sz*k,f=Math.sin(t*9+b.ph)*w*.5;g.beginPath();g.moveTo(x-w,y-f);g.quadraticCurveTo(x-w*.4,y-w*.5,x,y);g.quadraticCurveTo(x+w*.4,y-w*.5,x+w,y-f);g.stroke()}
 g.drawImage(L.hill,0,0,W,H);
 // دائرة سحرية في موقع البناء
 if(CS.prog<.98){const a=(1-CS.prog)*.85,ex=W/2,ey=CS.gy+10*s;g.save();g.strokeStyle='rgba(214,168,60,'+a+')';g.lineWidth=1.5;g.setLineDash([8,6]);g.lineDashOffset=-t*14;
  g.beginPath();g.ellipse(ex,ey,150*s,12*s,0,0,7);g.stroke();g.lineDashOffset=t*10;g.beginPath();g.ellipse(ex,ey,104*s,8*s,0,0,7);g.stroke();g.restore();
  g.fillStyle='rgba(235,190,70,'+a+')';for(let i=0;i<8;i++){const an=t*.4+i*Math.PI/4;star(g,ex+Math.cos(an)*150*s,ey+Math.sin(an)*12*s,4*k,an)}}
 // هالة الاكتمال
 if(CS.cel){const q=g.createRadialGradient(W/2,CS.sy+120*s,10,W/2,CS.sy+120*s,270*s);q.addColorStop(0,'rgba(255,225,120,'+(.3+.08*Math.sin(t*2))+')');q.addColorStop(1,'rgba(255,225,120,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}
 // القصر (يظهر من الأسفل للأعلى)
 const fy=CS.sy+CS.yr*s;
 if(CS.prog>.002){
  g.save();g.beginPath();g.rect(0,fy,W,H);g.clip();
  g.drawImage(L.cas,CS.sx,CS.sy,400*s,300*s);
  CS.WIN.forEach((w,i)=>{const a=.5+.28*Math.sin(t*3+i*1.7),x=CS.sx+w[0]*s,y=CS.sy+w[1]*s;
   g.fillStyle='rgba(255,208,110,'+a+')';g.beginPath();g.moveTo(x+s*.6,y+w[3]*s);g.lineTo(x+s*.6,y+w[2]*s/2);g.arc(x+w[2]*s/2,y+w[2]*s/2,w[2]*s/2-s*.6,Math.PI,0);g.lineTo(x+w[2]*s-s*.6,y+w[3]*s);g.closePath();g.fill()});
  FLAGS.forEach((f,i)=>{const px=CS.sx+f[0]*s,py=CS.sy+f[1]*s,ph=f[2]*1.6*s,w=f[2]*1.5*s,h=f[2]*.8*s;
   g.strokeStyle='#8a6d2f';g.lineWidth=1.1*s;g.beginPath();g.moveTo(px,py);g.lineTo(px,py-ph);g.stroke();
   g.fillStyle=i%2?'#d9574a':'#4a86da';g.strokeStyle='#dcb45c';g.lineWidth=.8;g.beginPath();g.moveTo(px,py-ph);
   for(let j=1;j<=6;j++){const u=j/6;g.lineTo(px+u*w,py-ph+Math.sin(t*5-u*4+f[0])*h*.22*u)}
   for(let j=6;j>=0;j--){const u=j/6;g.lineTo(px+u*w*.92,py-ph+h+Math.sin(t*5-u*4+f[0])*h*.22*u)}
   g.closePath();g.fill();g.stroke()});
  g.restore()}
 // خط التوهج عند حافة البناء
 if(building&&CS.prog>.002&&CS.prog<.998){
  const[a,b]=ext(CS.yr),x1=CS.sx+a*s,x2=CS.sx+b*s,hh=(3+10*CS.pulse)*s,q=g.createLinearGradient(x1,0,x2,0);
  q.addColorStop(0,'rgba(255,214,110,0)');q.addColorStop(.5,'rgba(255,222,130,.9)');q.addColorStop(1,'rgba(255,214,110,0)');g.fillStyle=q;g.fillRect(x1,fy-hh/2,x2-x1,hh);
  CS.em+=dt*40;while(CS.em>1){CS.em--;dust()}}
 g.drawImage(L.front,0,0,W,H);
 // أوراق الرياح
 for(const l of CS.leaves){l.x+=l.v*dt;l.y+=(Math.sin(t*1.3+l.ph)*18+6)*dt;l.rot+=dt*1.6;if(l.x>W+20){l.x=-20;l.y=H*(.1+.5*Math.random())}
  g.save();g.translate(l.x,l.y);g.rotate(l.rot);g.fillStyle=l.c;g.globalAlpha=.8;g.beginPath();g.ellipse(0,0,l.sz,l.sz*.45,0,0,7);g.fill();g.restore()}
 g.globalAlpha=1;
 // غبار ذهبي عائم
 g.fillStyle='#e8b94a';
 for(const m of CS.motes){m.y-=m.sp*dt;m.x+=Math.sin(t*.9+m.ph)*8*dt;if(m.y<-10){m.y=H+10;m.x=Math.random()*W}g.globalAlpha=Math.max(0,.3+.4*Math.sin(t*2+m.ph));star(g,m.x,m.y,m.r,t*.5+m.ph)}
 g.globalAlpha=1;
 // جسيمات البناء والألعاب النارية
 for(let i=CS.parts.length-1;i>=0;i--){const p=CS.parts[i];p.l+=dt;if(p.l>p.m){CS.parts.splice(i,1);continue}const u=1-p.l/p.m;
  if(p.k==='s'){g.globalAlpha=u;g.fillStyle='#fff6cf';star(g,p.x,p.y,p.r*(1.4-u*.6),p.l*3);continue}
  p.vy+=(p.k==='d'?140:70)*dt;if(p.k==='f'){p.vx*=1-1.2*dt;p.vy*=1-.6*dt}p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.min(1,u*1.4);
  if(p.k==='d'){g.fillStyle='#ffd25a';star(g,p.x,p.y,p.r*k*1.3,p.l*6)}
  else{g.strokeStyle=p.c;g.fillStyle=p.c;g.lineWidth=1.5;g.beginPath();g.moveTo(p.x-p.vx*.04,p.y-p.vy*.04);g.lineTo(p.x,p.y);g.stroke();g.beginPath();g.arc(p.x,p.y,p.r*k*u+.4,0,7);g.fill()}}
 g.globalAlpha=1;
 // تلميح عند الصفر + عدّاد
 g.textAlign='center';g.direction='rtl';
 if(CS.n===0&&CS.prog<.02){g.font='600 '+Math.round(15*k)+'px Tajawal,"Segoe UI",Tahoma,sans-serif';g.fillStyle='rgba(70,55,20,.78)';g.fillText('اكتب أسطراً لتُبنى القصر ✦',W/2,CS.gy-34*s)}
 g.font='700 '+Math.round(12*k)+'px Tajawal,"Segoe UI",Tahoma,sans-serif';
 const tx=Math.min(CS.n,TOTAL)+' من '+TOTAL,tw=g.measureText(tx).width+30;
 g.fillStyle='rgba(59,66,85,.78)';g.beginPath();g.roundRect?g.roundRect(12,H-34,tw,22,11):g.rect(12,H-34,tw,22);g.fill();
 g.strokeStyle='rgba(211,188,142,.9)';g.lineWidth=1;g.stroke();g.fillStyle='#f0dca8';g.fillText('🏰 '+tx,12+tw/2,H-18.5);
 // شريط الاكتمال
 const u=t-CS.ban;
 if(u>=0&&u<6.5){
  const a=u<.4?u/.4:u>5.5?6.5-u:1,sc=u<.6?Math.max(.01,easeBack(Math.min(1,u/.6))):1,fs=Math.round(26*k),txt='اكتمل القصر!';
  g.save();g.globalAlpha=a;g.translate(W/2,H*.2);g.scale(sc,sc);g.font='800 '+fs+'px "Reem Kufi",Tajawal,"Segoe UI",serif';
  const bw=g.measureText(txt).width+80,bh=fs*1.9,q=g.createLinearGradient(0,-bh/2,0,bh/2);q.addColorStop(0,'#fff0b8');q.addColorStop(.5,'#e8c35f');q.addColorStop(1,'#b8892a');
  g.fillStyle='#a97b25';g.beginPath();g.moveTo(-bw/2-26,-bh/2+8);g.lineTo(-bw/2+8,-bh/2+8);g.lineTo(-bw/2+8,bh/2+8);g.lineTo(-bw/2-26,bh/2+8);g.lineTo(-bw/2-12,8);g.closePath();g.fill();
  g.beginPath();g.moveTo(bw/2+26,-bh/2+8);g.lineTo(bw/2-8,-bh/2+8);g.lineTo(bw/2-8,bh/2+8);g.lineTo(bw/2+26,bh/2+8);g.lineTo(bw/2+12,8);g.closePath();g.fill();
  g.fillStyle=q;g.strokeStyle='#7a5a14';g.lineWidth=2;g.beginPath();g.rect(-bw/2,-bh/2,bw,bh);g.fill();g.stroke();
  g.fillStyle='#4a3500';g.textBaseline='middle';g.fillText(txt,0,2);g.textBaseline='alphabetic';
  g.fillStyle='#fff6cf';star(g,-bw/2+14,0,8,u*2);star(g,bw/2-14,0,8,-u*2);g.restore()}
 g.globalAlpha=1}

function loop(ts){
 if(!CS.run)return;CS.raf=requestAnimationFrame(loop);
 if(document.hidden)return;
 if(ts-CS.last<30)return;
 const dt=Math.min(.1,CS.last?(ts-CS.last)/1000:.033);CS.last=ts;CS.t+=dt;
 if(!CS.L&&!fit())return;
 draw(dt)}
function startLoop(){if(CS.run)return;CS.run=true;CS.last=0;CS.raf=requestAnimationFrame(loop)}
function stopLoop(){CS.run=false;cancelAnimationFrame(CS.raf)}

// ---------- الصوت (توليد حيّ بـ WebAudio: موسيقى + مؤثرات) ----------
const A={c:null,unl:0,on:false,bar:0,next:0,tm:0,wind:null};
const mf=m=>440*Math.pow(2,(m-69)/12);
const sndOn=()=>{try{return localStorage.getItem('goldenPaper.sound')!=='0'}catch(e){return true}};
const castleOn=()=>{try{return localStorage.getItem('gp.castle')==='1'}catch(e){return false}};
function actx(){
 if(A.c)return A.c;if(!A.unl)return null;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  const c=new C();A.c=c;
  A.m=c.createGain();A.m.gain.value=.9;const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=4;A.m.connect(cp);cp.connect(c.destination);
  const len=Math.floor(c.sampleRate*2.8),ir=c.createBuffer(2,len,c.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  const cvl=c.createConvolver();cvl.buffer=ir;const wet=c.createGain();wet.gain.value=.55;cvl.connect(wet);wet.connect(A.m);
  A.dry=c.createGain();A.dry.connect(A.m);
  A.mix=c.createGain();A.mix.connect(A.dry);A.mix.connect(cvl);
  const dl=c.createDelay(1);dl.delayTime.value=.41;const fb=c.createGain();fb.gain.value=.32,lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;
  A.mix.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(cvl);
  A.mus=c.createGain();A.mus.gain.value=0;A.mus.connect(A.mix);
  const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;A.nb=nb;
  return c}catch(e){A.c=null;return null}}
function nt(f,t,d,o){
 o=o||{};const c=A.c,osc=c.createOscillator(),g=c.createGain(),a=o.a||.008,h=o.h||0,v=o.v||.1;
 osc.type=o.type||'sine';osc.frequency.setValueAtTime(f,t);if(o.to)osc.frequency.exponentialRampToValueAtTime(o.to,t+d);if(o.det)osc.detune.value=o.det;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(0,t+a+h,Math.max(.02,(d-a-h)/4));
 let n=osc;if(o.lp){const b=c.createBiquadFilter();b.type='lowpass';b.frequency.setValueAtTime(o.lp,t);if(o.lpTo)b.frequency.exponentialRampToValueAtTime(o.lpTo,t+d);osc.connect(b);n=b}
 n.connect(g);g.connect(o.bus||A.mix);osc.start(t);osc.stop(t+d+.15)}
function nz(t,d,o){
 o=o||{};const c=A.c,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
 s.buffer=A.nb;f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f||1500,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||.8;
 g.gain.setValueAtTime(o.v||.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(o.bus||A.dry);s.start(t,Math.random()*1.5,d+.05)}
const PROG=[{b:38,c:[62,66,69,73]},{b:35,c:[59,62,66,69]},{b:43,c:[59,62,67,71]},{b:45,c:[57,61,64,69]},{b:38,c:[62,66,69,73]},{b:42,c:[61,64,69,73]},{b:43,c:[62,67,71,74]},{b:45,c:[61,64,69,73]}];
const BAR=3.64;
function bar(t,i){
 const ch=PROG[i%8],bus=A.mus;
 ch.c.forEach(m=>{const f=mf(m);[-5,5].forEach(dt=>nt(f,t,BAR+1.6,{type:'triangle',v:.02,a:1.2,h:BAR-1.4,det:dt,lp:1100,bus}))});
 nt(mf(ch.b),t,BAR+.8,{v:.17,a:.25,h:BAR-.8,bus});nt(mf(ch.b+12),t,BAR,{v:.04,a:.3,h:BAR-1.2,bus});
 if(i%4===0){nt(90,t,.9,{to:44,v:.24,a:.004,bus});nz(t,.12,{f:500,type:'lowpass',v:.05,bus})}
 const tones=[ch.c[0],ch.c[1],ch.c[2],ch.c[3],ch.c[0]+12,ch.c[1]+12,ch.c[2]+12],pat=i%2?[0,2,1,3,2,4,3,5]:[0,1,2,3,4,5,4,3];
 pat.forEach((p,j)=>{if(Math.random()<.1)return;const tt=t+j*(BAR/8)+Math.random()*.012,m=tones[p];nt(mf(m),tt,1.5,{type:'triangle',v:.075,a:.004,bus,lp:3200});nt(mf(m+12),tt,.7,{v:.018,a:.003,bus})});
 if(Math.random()<.5){const m=ch.c[Math.random()*4|0]+24;nt(mf(m),t+BAR*(.3+Math.random()*.6),2.4,{v:.04,a:.004,bus})}}
function tick(){const c=A.c;if(!c||!A.on)return;while(A.next<c.currentTime+1.5){bar(A.next,A.bar++);A.next+=BAR}}
function musicStart(){
 const c=A.c;if(!c||A.on)return;A.on=true;
 A.mus.gain.cancelScheduledValues(c.currentTime);A.mus.gain.setTargetAtTime(.8,c.currentTime,1.8);
 const s=c.createBufferSource();s.buffer=A.nb;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.6;
 const g=c.createGain();g.gain.value=.022;const lf=c.createOscillator();lf.frequency.value=.11;const lg=c.createGain();lg.gain.value=.013;lf.connect(lg);lg.connect(g.gain);
 s.connect(f);f.connect(g);g.connect(A.mus);s.start();lf.start();A.wind={s,lf};
 A.next=c.currentTime+.15;A.bar=0;clearInterval(A.tm);A.tm=setInterval(tick,300);tick()}
function musicStop(){
 if(!A.on)return;A.on=false;clearInterval(A.tm);const c=A.c,w=A.wind;A.wind=null;
 A.mus.gain.cancelScheduledValues(c.currentTime);A.mus.gain.setTargetAtTime(0,c.currentTime,.5);
 setTimeout(()=>{try{w&&(w.s.stop(),w.lf.stop())}catch(e){}},2500)}
function syncMusic(){
 try{
  if(castleOn()&&sndOn()&&!document.hidden){const c=actx();if(!c)return;
   if(c.state==='running')musicStart();else if(c.resume)c.resume().then(()=>{if(castleOn()&&sndOn()&&!document.hidden)musicStart()}).catch(()=>{})}
  else musicStop()}catch(e){}}
const rdy=()=>{try{const c=actx();return c&&c.state==='running'&&sndOn()?c:null}catch(e){return null}};
const PENT=[0,2,4,7,9];
function sfxBuild(k,n){
 const c=rdy();if(!c)return;const t=c.currentTime+.01,cnt=Math.min(k,6);
 for(let j=0;j<cnt;j++){const idx=n-k+j+1,f=mf(62+PENT[idx%5]+12*(Math.floor(idx/5)%3)),tt=t+j*.07;nt(f,tt,.9,{type:'triangle',v:.09,a:.004});nt(f*2,tt+.03,.5,{v:.03,a:.003})}
 nt(130,t,.22,{to:48,v:.28,a:.003,bus:A.dry});nz(t,.07,{f:1600,q:1.2,v:.07})}
function sfxCrumble(){const c=rdy();if(!c)return;const t=c.currentTime+.01;nz(t,.35,{f:900,to:200,v:.1,q:.7});nt(80,t,.3,{to:40,v:.18,a:.003,bus:A.dry})}
function sfxOn(){const c=rdy();if(!c)return;const t=c.currentTime+.02;for(let i=0;i<9;i++){const m=62+[0,2,4,7,9,12,14,16,19][i];nt(mf(m),t+i*.075,1.2,{type:'triangle',v:.07,a:.004});nt(mf(m+12),t+i*.075+.02,.8,{v:.02,a:.003})}nt(mf(86),t+.7,2.2,{v:.05,a:.004})}
function sfxOff(){const c=rdy();if(!c)return;const t=c.currentTime+.02;[81,76,72,69].forEach((m,i)=>nt(mf(m),t+i*.1,.9,{type:'triangle',v:.06,a:.004}))}
function sfxPop(){
 const c=rdy();if(!c)return;const t=c.currentTime+.01;
 nt(500,t,.38,{to:1900,v:.035,a:.02,bus:A.dry});
 nt(95,t+.38,.35,{to:40,v:.22,a:.003,bus:A.dry});nz(t+.38,.55,{f:1100,to:140,type:'lowpass',v:.16,q:.7});
 for(let i=0;i<7;i++)nz(t+.42+Math.random()*.7,.03,{f:3500,type:'highpass',v:.05,q:.5})}
function sfxDone(){
 const c=rdy();if(!c)return;const t=c.currentTime+.05,DS=[0,2,4,5,7,9,11];
 [[62,66,69,74],[57,61,64,69],[62,66,69,74]].forEach((cc,i)=>{const tt=t+i*.55;
  cc.forEach((m,j)=>nt(mf(m),tt,i===2?3.4:1.2,{type:'sawtooth',v:.032,a:.06,h:i===2?1.3:.2,lp:700,lpTo:2600,det:j%2?4:-4}));nt(mf(cc[0]-24),tt,1.5,{v:.15,a:.03})});
 for(let k=0;k<16;k++)nt(mf(62+DS[k%7]+12*Math.floor(k/7)),t+1.1+k*.055,1.3,{type:'triangle',v:.06,a:.004});
 for(let i=0;i<10;i++)nt(mf([86,88,90,93,95,98][i%6]),t+1.4+Math.random()*2.2,2.2,{v:.035,a:.004});
 for(let i=0;i<8;i++)nt(85-i*3,t+i*.07,.5,{to:45,v:.1+i*.025,a:.003,bus:A.dry})}
const unlock=()=>{A.unl=1;try{const c=actx();if(c&&c.state==='suspended'&&c.resume)c.resume()}catch(e){}if(CS.on)syncMusic()};
['pointerdown','keydown','touchstart','click'].forEach(ev=>addEventListener(ev,unlock,{passive:true,capture:true}));
document.addEventListener('visibilitychange',syncMusic);
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#sndBtn'))setTimeout(syncMusic,80)},true);

// ---------- نقطة الدخول (نفس الاسم القديم) ----------
function castleImpl(){
 const on=castleOn();cv.hidden=!on;
 if(!on){if(CS.on){CS.on=false;stopLoop();musicStop();sfxOff();CS.L=null;CS.W=0;ck=''}return}
 const first=!CS.on;
 if(first){CS.on=true;CS.prog=0;CS.cel=false;CS.n=0;CS.parts=[];CS.q=[];CS.ban=-99;fit(true)}
 const kx=E.textContent;
 if(!first&&kx===ck){syncMusic();return}
 ck=kx;
 const n=E.innerText.split('\n').filter(x=>x.replace(/\u200b/g,'').trim()).length;
 CS.target=Math.min(1,n/TOTAL);
 if(!first&&n>CS.n){sfxBuild(n-CS.n,n);CS.pulse=1}
 if(!first&&n<CS.n)sfxCrumble();
 CS.n=n;
 if(first)sfxOn();
 startLoop();syncMusic()}
_castle=castleImpl;setInterval(castleImpl,5000);castleImpl();
})();
})();
;
/* ترقية رأس الترتيب القديم (⠿) إلى التصميم الجديد */
(function(){const H='<i class="gi"></i><span class="ht">اسحب للترتيب<small>اشخط يمين أو يسار للمسح</small></span>';
const E=document.getElementById('editor');if(!E)return;
const up=()=>E.querySelectorAll('.ord .hd:not(.gd)').forEach(h=>{h.classList.add('gd');h.innerHTML=H});
up();new MutationObserver(up).observe(E,{childList:true,subtree:true})})();
;
/* نافذة التعليمات */
(function(){
 const btn=document.getElementById('helpBtn');if(!btn)return;
 const ov=document.createElement('div');ov.id='hlpOv';ov.hidden=true;
 ov.innerHTML='<div id="hlpBox" role="dialog" aria-modal="true" aria-label="التعليمات"><h2>📖 التعليمات</h2><div id="hlpBody">'
 +'<div class="gt">الأزرار</div>'
 +'<div class="it">اكتب اسم الزر ثم مسافة فيتحول إلى زر ⌨️</div>'
 +'<div class="it">اسحب الأزرار من الشريط إلى النص</div>'
 +'<div class="it">اضغط مرتين على أي زر لتغيير اسمه</div>'
 +'<div class="it">اضغط ✏️ لتعديل أزرار الشريط</div>'
 +'<div class="gt">الأوامر</div>'
 +'<div class="it">اكتب الكلمة ثم مسافة:</div>'
 +'<div class="cp"><span>مهمة</span><span>مسودة</span><span>تنبيه</span><span>تاريخ</span><span>تحفيز</span><span>عنوان</span><span>خطة</span><span>ترتيب</span><span>خلفية</span></div>'
 +'<div class="nt">«ترتيب»: اسحبها لترتيبها، واشخطها يمين أو يسار للمسح</div>'
 +'<div class="nt">«خلفية»: تشغّل أو تطفّي القلعة</div>'
 +'<div class="gt">الستايل</div>'
 +'<div class="it">اكتب «ستايل» ثم اسم الستايل ثم مسافة:</div>'
 +'<div class="cp"><span>ملكي</span><span>ناري</span><span>هادي</span><span>دفتر</span><span>نيون</span><span>عادي</span></div>'
 +'</div><button id="hlpX" type="button">تمام</button></div>';
 document.body.appendChild(ov);
 const open=()=>{document.body.classList.add('hlp-open');ov.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('on')));document.getElementById('hlpBody').scrollTop=0};
 const close=()=>{ov.classList.remove('on');setTimeout(()=>{ov.hidden=true;document.body.classList.remove('hlp-open')},230)};
 btn.addEventListener('click',open);
 document.getElementById('hlpX').addEventListener('click',close);
 ov.addEventListener('click',e=>{if(e.target===ov)close()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)close()});
})();
;
(function(){
const ed=document.getElementById('editor'),pp=document.getElementById('paper');
const viewing=()=>document.body.classList.contains('view');
const inside=(t,s)=>t&&t.closest&&t.closest(s);

/* ---------- شريط الأدوات ---------- */
const tb=document.createElement('div');tb.id='tb';
tb.innerHTML='<button id="unB">↶ تراجع</button><button id="reB">↷ تقديم</button><button id="vwB">👁 تصفح</button><button id="muB">🎵 موسيقى</button>';
document.getElementById('top').after(tb);
const $b=id=>document.getElementById(id);

/* ---------- وضع التصفح ---------- */
let locked=[];
function lockEdit(){
  [ed,...pp.querySelectorAll('[contenteditable="true"]')].forEach(n=>{if(n.getAttribute('contenteditable')==='true'){n.setAttribute('contenteditable','false');locked.push(n)}});
}
function setView(on){
  if(on){record();if(document.activeElement)document.activeElement.blur();getSelection().removeAllRanges();document.body.classList.add('view');lockEdit()}
  else{document.body.classList.remove('view');locked.forEach(n=>n.setAttribute('contenteditable','true'));locked=[]}
  $b('vwB').classList.toggle('on',on);$b('vwB').textContent=on?'✏️ كتابة':'👁 تصفح';
  buttons();
}
$b('vwB').onclick=()=>setView(!viewing());
['pointerdown','click','dblclick','beforeinput','keydown','paste','drop','cut'].forEach(type=>addEventListener(type,e=>{
  if(!viewing()||!inside(e.target,'#paper,#tray')||inside(e.target,'#backBtn'))return;
  const em=inside(e.target,'.em');
  if(em&&type==='click')fire(em);
  const tg=inside(e.target,'.md[data-kind=timer]');if(tg&&type==='click'&&window.__tmOpen)window.__tmOpen(tg);
  e.stopImmediatePropagation();
  if(type!=='pointerdown')e.preventDefault();
},true));

/* ---------- الضغطة المطوّلة قبل السحب ---------- */
const HOLD=320,DRAG='.chip:not(.add),.ord .hd,.note .nh,.note .mb,.gh';
let lp=null,armed=null;
function drop(){if(lp){clearTimeout(lp.t);lp=null}}
function disarm(){drop();if(armed){armed.classList.remove('armed');armed=null}}
addEventListener('pointerdown',e=>{
  if(!e.isTrusted||viewing())return;
  const h=inside(e.target,DRAG);
  if(!h||inside(e.target,'.ed,.x,.nc,.nd'))return;
  const ce=inside(e.target,'[contenteditable="true"]');if(ce&&h.contains(ce))return; /* تعديل اسم الزر فقط، مو الورقة نفسها */
  disarm();e.stopPropagation();
  const target=e.target,init={bubbles:true,cancelable:true,composed:true,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,button:0,buttons:1,clientX:e.clientX,clientY:e.clientY};
  lp={x:e.clientX,y:e.clientY,t:setTimeout(()=>{
    lp=null;if(!target.isConnected)return;
    armed=h;h.classList.add('armed');if(navigator.vibrate)navigator.vibrate(25);
    getSelection().removeAllRanges();
    target.dispatchEvent(new PointerEvent('pointerdown',init));
  },HOLD)};
},true);
addEventListener('pointermove',e=>{if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>9)drop()},true);
addEventListener('pointerup',disarm,true);
addEventListener('pointercancel',disarm,true);
addEventListener('touchmove',e=>{if(armed&&e.cancelable)e.preventDefault()},{passive:false,capture:true});
addEventListener('contextmenu',e=>{if(inside(e.target,DRAG+',.em'))e.preventDefault()},true);

/* ---------- تراجع / تقديم (لكل ورقة سجلّها) ---------- */
const hist=new WeakMap();let busy=false,rt=0;
const strip=h=>h.replace(/ contenteditable="(true|false)"(?=[^>]*class="(tx|nt)")/g,'').replace(/ (armed|hit)(?=[ "])/g,'').replace(/ style="(opacity: [\d.]*;)?"/g,'');
function state(){
  const p=packP('',ed.innerHTML,gl.innerHTML,notes,draftNotes);
  let html=p.html;
  if(viewing())return null;
  return JSON.stringify({h:strip(html),g:p.gl,n:p.notes,d:p.drafts});
}
function H(){const p=papers[cur];let h=hist.get(p);if(!h){h={s:[],d:[],i:-1};hist.set(p,h)}return h}
function record(){
  clearTimeout(rt);
  if(busy||viewing())return;
  if(drag||document.querySelector('.armed,.dph')){later();return}
  const h=H(),s=state(),dd=window.brSnap?brSnap():null;if(s===h.s[h.i]&&dd===h.d[h.i])return;
  h.s.length=h.i+1;h.d.length=h.i+1;h.s.push(s);h.d.push(dd);if(h.s.length>120){h.s.shift();h.d.shift()}h.i=h.s.length-1;buttons();
}
function later(){clearTimeout(rt);rt=setTimeout(record,350)}
function buttons(){const h=H();$b('unB').disabled=viewing()||h.i<1;$b('reB').disabled=viewing()||h.i>=h.s.length-1;for(const[id,k]of[['brUn','unB'],['brUm','unB'],['brRe','reB'],['brRm','reB']]){const x=$b(id);if(x)x.disabled=$b(k).disabled}}
function restore(s){
  const o=JSON.parse(s);busy=true;
  if(document.activeElement)document.activeElement.blur();
  notes.splice(0).forEach(n=>n.remove());
  for(const k in draftNotes){draftNotes[k].remove();delete draftNotes[k]}
  const top=ed.scrollTop;
  ed.innerHTML=o.h;gl.innerHTML=o.g;
  o.n.forEach(d=>mkNote(d));
  for(const k in o.d){const a={dataset:{nid:k},getBoundingClientRect:()=>({left:0,right:0,top:0,bottom:0,width:0,height:0})};draftNotes[k]=mkNote(o.d[k],a)}
  ed.scrollTop=top;
  setTimeout(()=>{busy=false;buttons()},60);
}
function step(d){
  record();const h=H(),i=h.i+d;if(i<0||i>=h.s.length)return;
  endFx();h.i=i;restore(h.s[i]);if(window.brRestore)brRestore(h.d[i]);buttons();
}
$b('unB').onclick=()=>step(-1);
$b('reB').onclick=()=>step(1);
window.gpStep=step;window.gpBtns=buttons;
addEventListener('brchange',later);
addEventListener('brload',()=>{const h=H(),sn=window.brSnap?brSnap():null;h.d=h.d.map(x=>x==='loading'?sn:x);record()});
['unB','reB'].forEach(id=>$b(id).addEventListener('pointerdown',e=>e.preventDefault()));
new MutationObserver(()=>{if(!busy)later()}).observe(pp,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['style','class','aria-checked','data-v','data-id']});
let seen=papers[cur];
setInterval(()=>{if(papers[cur]!==seen){seen=papers[cur];endFx();if(viewing())lockEdit();else{record()}buttons()}},250);

/* ---------- الأصوات ---------- */
let ac=null,nbuf=null;
function actx(){
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  if(!ac){ac=new C();nbuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(ac.state==='suspended')ac.resume();return ac;
}
function env(g,t,v,a,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)}
function tn(f,at,d,o={}){const t=ac.currentTime+at,os=ac.createOscillator(),g=ac.createGain();os.type=o.w||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);env(g,t,o.v||.12,o.a||.01,d);os.connect(g);g.connect(o.bus||ac.destination);os.start(t);os.stop(t+d+.05)}
function ns(at,d,f,o={}){const t=ac.currentTime+at,s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;q.type=o.ty||'bandpass';q.frequency.setValueAtTime(f,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+d);q.Q.value=o.q||1;env(g,t,o.v||.18,o.a||.02,d);s.connect(q);q.connect(g);g.connect(ac.destination);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
const R=Math.random,rep=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const arp=(l,step,d,o)=>l.forEach((f,i)=>tn(f,i*step,d,o));
const SND={
 fire(){ns(0,1.1,700,{ty:'lowpass',to:200,v:.3,a:.15});rep(14,()=>ns(R()*1,.04,2500+R()*2000,{v:.15,a:.003}))},
 water(){rep(7,i=>tn(500+R()*500,i*.1,.14,{to:1400+R()*400,v:.1}))},
 ice(){arp([2093,2637,3136,3951,3136],.09,.9,{v:.06});ns(0,.5,7000,{ty:'highpass',v:.05})},
 bolt(){ns(0,.18,3000,{ty:'highpass',v:.35,a:.003});tn(1800,0,.25,{w:'sawtooth',to:60,v:.12});ns(.15,1,300,{ty:'lowpass',to:60,v:.35})},
 wind(){ns(0,1.5,300,{to:1500,q:3,v:.22,a:.6});ns(.4,1.1,900,{to:350,q:5,v:.12,a:.4})},
 earth(){tn(110,0,.6,{to:35,v:.35});ns(0,.7,250,{ty:'lowpass',v:.35,a:.005});rep(6,()=>ns(.1+R()*.5,.06,600,{v:.1}))},
 leaf(){arp([523,659,784,1047],.12,.6,{w:'triangle',v:.09});ns(0,.8,4000,{v:.05,a:.2})},
 light(){arp([523,784,1047,1568,2093],.07,1.2,{v:.07})},
 night(){arp([880,659,554,440],.2,1.3,{v:.08})},
 love(){[0,.28,.75,1.03].forEach(t=>tn(90,t,.18,{to:45,v:.3}));arp([659,831,988],.18,1,{v:.05})},
 steel(){ns(0,.2,5000,{to:1500,v:.2});[1250,2010,3170].forEach(f=>tn(f,.05,.8,{w:'triangle',v:.06}))},
 royal(){[[392,0],[392,.14],[523,.28],[659,.5]].forEach(([f,t])=>{tn(f,t,.4,{w:'sawtooth',v:.05,a:.03});tn(f*1.5,t,.4,{w:'triangle',v:.05})})},
 coin(){rep(8,i=>tn(i%2?2637:1976,i*.07,.18,{w:'triangle',v:.07}))},
 bird(){rep(6,i=>tn(2200+R()*600,i*.13+(i>2?.15:0),.09,{to:3400,v:.07}))},
 music(){arp([523,587,659,784,880,1047],.11,.7,{w:'triangle',v:.09})},
 roar(){tn(130,0,1.1,{w:'sawtooth',to:55,v:.16,a:.1});tn(137,0,1.1,{w:'square',to:50,v:.08,a:.1});ns(0,1.1,500,{ty:'lowpass',to:150,v:.28,a:.15})},
 magic(){rep(12,i=>tn(700+R()*2200,i*.06,.4,{v:.05}))},
 boom(){tn(90,0,.8,{to:30,v:.4,a:.003});ns(0,1,1500,{ty:'lowpass',to:80,v:.35,a:.005})},
 clock(){rep(6,i=>ns(i*.2,.04,i%2?2200:3200,{q:8,v:.35,a:.002}))},
 win(){arp([523,659,784],.12,.3,{w:'square',v:.05});[1047,1319,1568].forEach(f=>tn(f,.4,1,{w:'triangle',v:.06}))}
};

/* ---------- الشعارات: [الاسم، كلمات إضافية، اللون الأول، اللون الثاني، الرسم، الصوت، الحركة، الجزيئات] ---------- */
const L=[
 ['مهم','ضروري','#ffcf5a','#b3401a','<path d="M20 8v16M20 31v1"/>','clock','pulse','❗'],
 ['حزن','حزين','#9fc0e8','#2d3f6e','<circle cx="20" cy="20" r="11"/><path d="M14 27q6-6 12 0M15 16v1M25 16v1"/>','night','rain','💧'],
 ['فرح','سعاده فرحان','#ffe36b','#e0701a','<circle cx="20" cy="20" r="11"/><path d="M14 23q6 8 12 0M15 16v1M25 16v1"/>','win','jump','🎉'],
 ['غضب','عصبي','#ff8a6a','#8a1420','<circle cx="20" cy="20" r="11"/><path d="M14 28q6-5 12 0M13 14l5 3M27 14l-5 3"/>','boom','quake','💢'],
 ['خوف','رعب','#c0b0ff','#2a1f5a','<circle cx="20" cy="20" r="11"/><path d="M17 26a3 4 0 1 0 6 0 3 4 0 1 0-6 0M15 16v1M25 16v1"/>','wind','shock','👻'],
 ['فكره','فكرة','#fff0a0','#c07a00','<path d="M15 26c-8-7-4-18 5-18s13 11 5 18v3H15zM16 33h8"/>','magic','glow','💡'],
 ['سؤال','استفهام','#9ff0e0','#126a70','<path d="M14 15c0-9 13-9 12 0-1 5-6 5-6 11M20 32v1"/>','bird','float','❔'],
 ['نار','حريق لهب','#ff9a3c','#c0261b','<path d="M22 5c1 7 10 10 8 20-1 6-5 9-10 9s-10-3-10-10c0-5 2-8 5-11 0 4 1 6 3 7-2-6 0-11 4-15z" class="f"/>','fire','burn','🔥'],
 ['ماء','مي مياه','#4fd0ff','#1456b8','<path d="M20 7c5 7 9 11 9 17a9 9 0 0 1-18 0c0-6 4-10 9-17z" class="f"/>','water','wave','💧'],
 ['ثلج','جليد برد','#c8f6ff','#3a8fc4','<path d="M20 8v24M9.600 14l20.800 12M9.600 26l20.800-12M16 9l4 4 4-4M16 31l4-4 4 4"/>','ice','freeze','❄'],
 ['برق','رعد صاعقه','#d9a8ff','#5a22b0','<path d="M23 6L11 22h8l-3 12 13-18h-8z" class="f"/>','bolt','shock','⚡'],
 ['ريح','رياح هوا عاصفه','#8ff0d0','#12846e','<path d="M8 16h17a4 4 0 1 0-4-4M8 22h22a4 4 0 1 1-4 4M8 28h9"/>','wind','blow','🍃'],
 ['صخر','حجر ارض جبل','#ffd36b','#8a5a12','<path d="M6 30l10-18 6 10 4-6 8 14z" class="f"/>','earth','quake','🪨'],
 ['طبيعه','شجره ورق','#a8e85a','#2c7a1e','<path d="M31 9C16 9 9 17 11 29c12 2 20-5 20-20zM9 32l14-15"/>','leaf','grow','🌿'],
 ['شمس','صباح نور','#ffe36b','#e07b00','<circle cx="20" cy="20" r="6" class="f"/><path d="M20 7v4M20 29v4M7 20h4M29 20h4M11 11l3 3M26 26l3 3M29 11l-3 3M14 26l-3 3"/>','light','glow','✺'],
 ['قمر','ليل','#9fb4ff','#232a6e','<path d="M25 8a13 13 0 1 0 7 19 11 11 0 0 1-7-19z" class="f"/>','night','float','🌙'],
 ['نجمه','نجم نجوم','#fff0a0','#b8860b','<path d="M20 7l3.500 9 9.500.5-7.500 6 2.500 9.500-8-5.500-8 5.500 2.500-9.500-7.500-6 9.500-.5z" class="f"/>','magic','glow','⭐'],
 ['قلب','حب','#ff8fb0','#b81e54','<path d="M20 31s-12-7-12-15a6.500 6.500 0 0 1 12-3.500A6.500 6.500 0 0 1 32 16c0 8-12 15-12 15z" class="f"/>','love','beat','💗'],
 ['سيف','قتال معركه','#cfd8e8','#4a5670','<path d="M31 8l-1 7-13 13-5-5 13-13zM10 21l9 9M13 27l-5 5"/>','steel','slash','⚔'],
 ['درع','حمايه','#7fb8ff','#1d4488','<path d="M20 7l11 4v8c0 7-5 11-11 14-6-3-11-7-11-14v-8zM20 13v13M14 19h12"/>','steel','pulse','🛡'],
 ['تاج','ملك','#ffe08a','#a86a00','<path d="M8 29l-1-17 8 7 5-11 5 11 8-7-1 17z" class="f"/>','royal','rise','👑'],
 ['كنز','ذهب فلوس','#ffd24a','#8a4b10','<path d="M8 18c0-12 24-12 24 0v13H8zM8 20h24M20 18v7"/>','coin','jump','🪙'],
 ['مفتاح','سر','#e8d6a0','#6a5526','<circle cx="14" cy="15" r="6"/><path d="M18.500 19.500L31 32M26 27l4-4M23 24l3-3"/>','coin','spin','✦'],
 ['ورده','ورد زهره','#ffb0d8','#a82a78','<circle cx="20" cy="20" r="3.500" class="f"/><path d="M20 16c-6-12 12-8 3 1 12-4 8 14-1 5 5 12-14 10-5 0-12 5-10-14 1-4-8-7 0-12 2-2z"/>','leaf','grow','🌸'],
 ['فراشه','حلم','#c9a8ff','#4b3bb0','<path d="M20 13v18M20 19C14 5 4 11 9 20c-4 6 3 14 11 3 8 11 15 3 11-3 5-9-5-15-11-1M17 9l3 4 3-4"/>','magic','float','🦋'],
 ['طير','حريه','#a8e4ff','#2a6fa0','<path d="M6 17c7-3 11 0 14 6 3-6 7-9 14-6M11 28c4-2 7 0 9 3 2-3 5-5 9-3"/>','bird','float','🪶'],
 ['موسيقى','لحن اغنيه','#ff9ff0','#6a2a9a','<path d="M15 28V11l16-3v17"/><ellipse cx="11.500" cy="28" rx="4" ry="3" class="f"/><ellipse cx="27.500" cy="25" rx="4" ry="3" class="f"/>','music','wave','🎵'],
 ['بحر','موج','#5ae0e0','#0b4f80','<path d="M7 16q4-6 8.500 0t8.500 0 9 0M7 23q4-6 8.500 0t8.500 0 9 0M7 30q4-6 8.500 0t8.500 0 9 0"/>','wind','wave','🫧'],
 ['مطر','غيم','#a8c8e8','#35527a','<path d="M13 23a6 6 0 0 1 0-12 8 8 0 0 1 15 1 5.500 5.500 0 0 1-1 11zM14 27l-2 5M21 27l-2 5M28 27l-2 5"/>','water','rain','💧'],
 ['تنين','وحش','#ff7a5a','#5a0f2a','<path d="M8 12l9 4 3-9 3 9 9-4-4 12-8 9-8-9zM15 21l3 2M25 21l-3 2"/>','roar','quake','🔥'],
 ['سحر','سحري','#b58cff','#2c1a70','<path d="M9 32l17-17M28 7l1.500 4.500L34 13l-4.500 1.500L28 19l-1.500-4.500L22 13l4.500-1.500zM12 9v6M9 12h6M31 25v6M28 28h6"/>','magic','rainbow','✨'],
 ['انفجار','قنبله بوم','#ffc04a','#a8200a','<path d="M20 5l4 9 9-4-4 9 7 5-9 2 2 10-9-6-8 7 1-11-9-2 8-5-4-9 9 4z" class="f"/>','boom','blast','💥'],
 ['وقت','ساعه زمن','#e8dcc0','#5a4a6a','<path d="M12 8h16M12 32h16M13 8c0 8 7 9 7 12s-7 4-7 12M27 8c0 8-7 9-7 12s7 4 7 12"/>','clock','spin','⏳'],
 ['فوز','نصر انتصار بطل','#ffe58a','#b06a00','<path d="M13 8h14v8a7 7 0 0 1-14 0zM13 11H7c0 5 3 7 6 7M27 11h6c0 5-3 7-6 7M20 23v6M13 32h14"/>','win','jump','🎉'],
 ['جوهره','الماس كريستال','#9ff0ff','#0a4a8f','<path d="M13 9h14l7 9-14 15L6 18zM6 18h28M13 9l-1 9 8 15 8-15-1-9"/>','ice','rainbow','💎']
];
const nz=w=>w.replace(/[ً-ْـ​ ]/g,'').replace(/[^\p{L}\p{N}]/gu,'').replace(/[ةه]/g,'ه').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');
const WORD={},BY={};
L.forEach((x,i)=>{BY[x[0]]=i;[x[0],...x[1].split(' ')].forEach(w=>{WORD[nz(w)]=x[0];WORD[nz('ال'+w)]=x[0]})});
function make(key){
  const x=L[BY[key]],el=document.createElement('span'),id='eg'+BY[key];
  el.className='em';el.contentEditable='false';el.dataset.em=key;el.setAttribute('role','button');el.setAttribute('aria-label','شعار '+key);
  el.style.setProperty('--c',x[2]);
  el.innerHTML='<svg viewBox="0 0 40 40"><defs><radialGradient id="'+id+'" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="'+x[2]+'"/><stop offset="1" stop-color="'+x[3]+'"/></radialGradient></defs>'
   +'<path d="M20-2l5 6h-10zM20 42l5-6h-10zM-2 20l6-5v10zM42 20l-6-5v10z" fill="#d3bc8e" stroke="#7a6232" stroke-width=".6"/>'
   +'<circle cx="20" cy="20" r="18" fill="url(#'+id+')" stroke="#f0dca8" stroke-width="2.200"/><circle cx="20" cy="20" r="15.200" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".8"/>'
   +'<g transform="translate(20 20) scale(.78) translate(-20 -20)" fill="none" stroke="#fffbea" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">'+x[4].replace(/class="f"/g,'style="fill:#fffbea"')+'</g></svg>';
  return el;
}
ed.addEventListener('input',e=>{
  if(viewing()||e.inputType!=='insertText'||!e.data||!/\s$/.test(e.data))return;
  const s=getSelection();if(!s.rangeCount)return;
  const n=s.anchorNode,o=s.anchorOffset;if(!n||n.nodeType!==3||!ed.contains(n))return;
  const m=n.data.slice(0,o).match(/(\S+)(\s)$/);if(!m)return;
  const key=WORD[nz(m[1])];if(!key)return;
  record();
  const keepWord=key==='حزن'||key==='فرح'||key==='غضب';
  const r=document.createRange();
  if(keepWord){r.setStart(n,o-1);r.collapse(true)}else{r.setStart(n,o-m[0].length);r.setEnd(n,o-1);r.deleteContents()}
  const el=make(key);r.insertNode(el);
  let nx=el.nextSibling;if(!nx||nx.nodeType!==3){nx=document.createTextNode(' ');el.after(nx)}
  const c=document.createRange();c.setStart(nx,Math.min(1,nx.length));c.collapse(true);s.removeAllRanges();s.addRange(c);
  setTimeout(()=>fire(el),60);
});
ed.addEventListener('beforeinput',e=>{
  if(e.inputType!=='deleteContentBackward')return;
  const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return;
  const n=s.anchorNode,o=s.anchorOffset,z=/^​*$/;
  let p=null;if(n.nodeType===3){if(z.test(n.data.slice(0,o)))p=n.previousSibling}else p=n.childNodes[o-1];
  while(p&&p.nodeType===3&&z.test(p.data))p=p.previousSibling;
  if(p&&p.nodeType===1&&p.matches('.em')){e.preventDefault();p.remove()}
});
ed.addEventListener('click',e=>{const el=inside(e.target,'.em');if(el){e.stopPropagation();fire(el)}});
ed.addEventListener('pointerdown',e=>{if(inside(e.target,'.em'))e.preventDefault()});

/* ---------- التأثير المؤقت على الكلام المحيط ---------- */
let live=[],liveT=0;
function endFx(){clearTimeout(liveT);live.forEach(n=>n.remove());live=[];if(window.CSS&&CSS.highlights)CSS.highlights.delete('emfx')}
ed.addEventListener('scroll',endFx);ed.addEventListener('input',endFx);
const glow=c=>'0 0 6px '+c+',0 0 14px '+c;
/* كل حركة: (اتجاه x، اتجاه y، رقم الكلمة) ← إطارات */
const MOVE={
 burn:()=>[{color:'#d4380d',textShadow:glow('#ff9a3c'),transform:'translateY(0) skewX(0)'},{color:'#ff6a00',textShadow:'0 -6px 10px #ff6a00,0 -12px 18px #ffd000',transform:'translateY(-4px) skewX(6deg)'},{color:'#8a1c00',textShadow:glow('#ff3b00'),transform:'translateY(1px) skewX(-6deg)'},{color:'#ff7a00',textShadow:'0 -8px 12px #ff9a00',transform:'translateY(-3px) skewX(3deg)'}],
 wave:()=>[{transform:'translateY(0)',color:'#1456b8'},{transform:'translateY(-10px)',color:'#0aa8e8',textShadow:glow('#8fe4ff')},{transform:'translateY(7px)',color:'#1456b8'},{transform:'translateY(-5px)',color:'#0aa8e8'},{transform:'translateY(0)'}],
 freeze:()=>[{color:'#2a8fc4',transform:'scale(1)'},{color:'#eaffff',textShadow:'0 0 2px #0a5a8a,'+glow('#7de3ff'),transform:'scale(1.07)',offset:.2},{color:'#eaffff',textShadow:'0 0 2px #0a5a8a,'+glow('#7de3ff'),transform:'scale(1.07)',offset:.85},{transform:'scale(1)'}],
 shock:()=>Array.from({length:14},(_,i)=>({transform:'translate('+(R()*8-4)+'px,'+(R()*8-4)+'px)',color:i%2?'#6a1ad0':'#ffffff',textShadow:glow('#b45cff')})),
 blow:(x,y,i)=>[{transform:'none'},{transform:'translate(-34px,'+(-6-i%3*5)+'px) rotate(-9deg) skewX(18deg)',color:'#12846e',offset:.45},{transform:'translate(-18px,4px) rotate(5deg) skewX(10deg)',offset:.7},{transform:'none'}],
 quake:()=>Array.from({length:16},(_,i)=>({transform:'translate('+(i%2?5:-5)+'px,'+(R()*6-3)+'px) rotate('+(R()*10-5)+'deg)',color:'#8a4a08'})),
 grow:()=>[{transform:'scale(1)'},{transform:'scale(1.22) rotate(-3deg)',color:'#2c8a1e',textShadow:glow('#b8f07a')},{transform:'scale(1.12) rotate(3deg)',color:'#2c8a1e',textShadow:glow('#b8f07a')},{transform:'scale(1)'}],
 glow:()=>[{},{color:'#a86a00',textShadow:glow('#ffd83a')+',0 0 26px #ffd83a',transform:'scale(1.12)',offset:.35},{color:'#a86a00',textShadow:glow('#ffd83a'),offset:.75},{}],
 float:(x,y,i)=>[{transform:'none'},{transform:'translateY(-16px) rotate('+(i%2?5:-5)+'deg)',color:'#4b3bb0',textShadow:glow('#b8c4ff'),offset:.4},{transform:'translateY(-9px) rotate('+(i%2?-4:4)+'deg)',color:'#4b3bb0',offset:.7},{transform:'none'}],
 beat:()=>[1,1.28,1,1.28,1,1.2,1].map(s=>({transform:'scale('+s+')',color:'#c81e5a',textShadow:s>1?glow('#ff8fb0'):'none'})),
 slash:(x,y,i)=>[{transform:'none'},{transform:'translate('+(i%2?14:-14)+'px,0) skewX(-30deg)',color:'#4a5670',textShadow:glow('#fff'),offset:.15},{transform:'translate('+(i%2?-6:6)+'px,0) skewX(14deg)',offset:.35},{transform:'none'}],
 pulse:()=>[{},{color:'#1d4488',textShadow:'0 0 1px #fff,'+glow('#4fa0ff'),transform:'scale(1.14)',offset:.2},{color:'#1d4488',textShadow:glow('#4fa0ff'),transform:'scale(.98)',offset:.5},{color:'#1d4488',textShadow:glow('#4fa0ff'),transform:'scale(1.1)',offset:.7},{}],
 rise:()=>[{transform:'none'},{transform:'translateY(-9px) scale(1.15)',color:'#9a6400',textShadow:glow('#ffe08a'),offset:.3},{transform:'translateY(-9px) scale(1.15)',color:'#9a6400',textShadow:glow('#ffe08a'),offset:.75},{transform:'none'}],
 jump:()=>[0,-16,0,-9,0,-4,0].map(v=>({transform:'translateY('+v+'px)',color:'#9a6400',textShadow:glow('#ffd24a')})),
 spin:()=>[{transform:'rotateY(0)'},{transform:'rotateY(360deg)',color:'#7a5a20',textShadow:glow('#ffe9a8')},{transform:'rotateY(720deg)'}],
 rain:(x,y,i)=>[{transform:'none'},{transform:'translateY(9px) scaleY(1.25)',color:'#35527a',offset:.25},{transform:'translateY(-2px)',offset:.45},{transform:'translateY(7px) scaleY(1.18)',color:'#35527a',offset:.7},{transform:'none'}],
 rainbow:()=>['#e0245e','#e07b00','#2c9a3e','#0a8ad0','#7b2ff7','#e0245e'].map((c,i)=>({color:c,textShadow:glow(c),transform:'translateY('+(i%2?-5:2)+'px)'})),
 blast:(x,y)=>[{transform:'none'},{transform:'translate('+x*55+'px,'+y*55+'px) rotate('+(x*40)+'deg) scale(1.15)',color:'#c0260a',textShadow:glow('#ffb000'),offset:.25},{transform:'translate('+x*40+'px,'+y*40+'px) rotate('+(x*25)+'deg)',offset:.55},{transform:'none'}]
};
function nearWords(cx,cy){
  const out=[],er=ed.getBoundingClientRect(),w=document.createTreeWalker(ed,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){
    const re=/[^\s​]+/g;let m;
    while((m=re.exec(n.data))){
      const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
      const q=r.getClientRects();if(q.length!==1)continue;
      const b=q[0],dx=b.left+b.width/2-cx,dy=b.top+b.height/2-cy;
      if(Math.abs(dy)>95||Math.abs(dx)>230||b.top<er.top||b.bottom>er.bottom)continue;
      out.push({r,b,t:m[0],el:n.parentElement,dx,dy,d:Math.hypot(dx,dy*1.6)});
    }
  }
  return out.sort((a,b)=>a.d-b.d).slice(0,28);
}
function add(n,css){n.style.cssText+=css;document.body.appendChild(n);live.push(n);return n}
function fire(el){
  const i=BY[el.dataset.em];if(i===undefined)return;
  const x=L[i];endFx();
  el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),650);
  let on=true;try{on=localStorage.getItem('goldenPaper.sound')!=='0'}catch(e){}
  if(on&&actx())SND[x[5]]();
  if(navigator.vibrate)navigator.vibrate(x[6]==='quake'||x[6]==='blast'?[60,40,60]:20);
  const b=el.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2,DUR=2400;
  const words=nearWords(cx,cy);
  if(window.CSS&&CSS.highlights&&words.length)CSS.highlights.set('emfx',new Highlight(...words.map(w=>w.r)));
  words.forEach((w,k)=>{
    const s=getComputedStyle(w.el),c=document.createElement('span');c.className='fxw';c.textContent=w.t;
    add(c,'left:'+w.b.left+'px;top:'+w.b.top+'px;height:'+w.b.height+'px;line-height:'+w.b.height+'px;font:'+s.fontStyle+' '+s.fontWeight+' '+parseFloat(s.fontSize)*(+getComputedStyle(document.documentElement).getPropertyValue('--z')||1)+'px/'+w.b.height+'px '+s.fontFamily+';color:'+s.color);
    const d=w.d||1;
    c.animate(MOVE[x[6]](w.dx/d,w.dy/d,k),{duration:DUR-400,delay:Math.min(380,w.d*1.8),easing:'ease-in-out'});
  });
  const ring=document.createElement('div');ring.className='fxr';ring.style.setProperty('--c',x[2]);
  add(ring,'left:'+(cx-20)+'px;top:'+(cy-20)+'px;width:40px;height:40px').animate([{transform:'scale(.5)',opacity:1},{transform:'scale(7)',opacity:0}],{duration:900,easing:'ease-out',fill:'forwards'});
  const fall=['rain','freeze'].includes(x[6]),up=['burn','float','grow','rise'].includes(x[6]);
  for(let k=0;k<22;k++){
    const p=document.createElement('span');p.className='fxp';p.textContent=x[7];
    const a=R()*6.283,rad=50+R()*110,sx=fall?cx+(R()-.5)*300:cx,sy=fall?cy-80-R()*50:cy;
    const dx=fall?(R()-.5)*30:x[6]==='blow'?-120-R()*170:Math.cos(a)*rad,dy=fall?130+R()*70:up?-50-R()*130:x[6]==='blow'?(R()-.5)*90:Math.sin(a)*rad*.7;
    add(p,'left:'+(sx-8)+'px;top:'+(sy-8)+'px;font-size:'+(11+R()*13)+'px;color:'+x[2]+';text-shadow:0 0 8px '+x[3]+';opacity:0')
     .animate([{transform:'translate(0,0) scale(.4)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(1.15) rotate('+(R()*360-180)+'deg)',opacity:0}],{duration:900+R()*900,delay:R()*450,easing:'ease-out',fill:'forwards'});
  }
  liveT=setTimeout(endFx,DUR);
}

/* ---------- لوحة الشعارات (من القائمة) ---------- */
const ov=document.createElement('div');ov.id='emOv';ov.hidden=true;
ov.innerHTML='<div id="emBox"><p>اضغط شعارًا لإضافته، أو اكتب اسمه في الورقة ثم مسافة</p><div id="emGrid"></div></div>';
document.body.appendChild(ov);
let caretR=null;
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode))caretR=s.getRangeAt(0).cloneRange()});
const mb=document.createElement('button');mb.id='emBtn';mb.textContent='🔮 الشعارات';mb.style.cssText='border:2px solid #d3bc8e;border-radius:999px;background:#ece5d8;color:#495366;font:700 15px Tajawal,sans-serif;cursor:pointer';
document.getElementById('menuPop').prepend(mb);
mb.onclick=()=>{
  const g=ov.querySelector('#emGrid');
  if(!g.children.length)L.forEach(x=>{const b=document.createElement('button');b.append(make(x[0]),document.createTextNode(x[0]));b.onclick=()=>{
    ov.hidden=true;if(viewing())return;
    record();const el=make(x[0]);
    let r=caretR&&ed.contains(caretR.startContainer)?caretR:null;
    if(!r){r=document.createRange();r.selectNodeContents(ed);r.collapse(false)}
    r.collapse(false);const sp=document.createTextNode('​ ');r.insertNode(sp);r.insertNode(el);
    const c=document.createRange();c.setStartAfter(sp);c.collapse(true);caretR=c;
    el.scrollIntoView({block:'nearest'});setTimeout(()=>fire(el),80);
  };g.appendChild(b)});
  ov.hidden=false;
};
ov.onclick=e=>{if(e.target===ov)ov.hidden=true};

/* ---------- الموسيقى الهادئة ---------- */
let mu=null;
const hz=m=>440*Math.pow(2,(m-69)/12);
const CH=[[48,64,67,71],[45,64,67,72],[41,64,69,72],[43,62,67,71]];
function musicOn(){
  if(!actx())return;
  const bus=ac.createGain();bus.gain.value=.0001;bus.gain.exponentialRampToValueAtTime(.8,ac.currentTime+1.5);
  const dl=ac.createDelay(1),fb=ac.createGain();dl.delayTime.value=.45;fb.gain.value=.3;bus.connect(ac.destination);bus.connect(dl);dl.connect(fb);fb.connect(dl);fb.connect(ac.destination);
  let k=0;
  const bar=()=>{
    const c=CH[k++%4];
    tn(hz(c[0]),0,4.6,{v:.09,a:.8,bus});
    c.slice(1).forEach(m=>tn(hz(m),0,4.6,{w:'triangle',v:.022,a:1.4,bus}));
    [1,2,3,2,1,3].forEach((j,i)=>{if(R()>.15)tn(hz(c[j]+12),i*.66+.1,1.6,{v:.045,a:.02,bus})});
  };
  bar();mu={bus,fb,t:setInterval(()=>{if(ac.state==='running')bar()},4000)};
}
function musicOff(){
  if(!mu)return;const m=mu;mu=null;clearInterval(m.t);
  m.bus.gain.cancelScheduledValues(ac.currentTime);m.bus.gain.setTargetAtTime(0,ac.currentTime,.25);
  setTimeout(()=>{m.bus.disconnect();m.fb.disconnect()},1500);
}
$b('muB').onclick=()=>{mu?musicOff():musicOn();$b('muB').classList.toggle('on',!!mu);$b('muB').textContent=mu?'⏸ إيقاف':'🎵 موسيقى'};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});

record();buttons();
})();
;
(function(){
const root=document.documentElement,ed=document.getElementById('editor'),KEY='goldenPaper.zoom';
const bar=document.createElement('div');bar.id='szBar';bar.hidden=true;
bar.innerHTML='<button id="szM" aria-label="تصغير">−</button><input type="range" id="szR" min="60" max="200" step="5" aria-label="الحجم"><button id="szP" aria-label="تكبير">＋</button><span id="szV"></span><button id="szX" aria-label="تم">✓</button>';
document.getElementById('app').appendChild(bar);
const r=bar.querySelector('#szR'),v=bar.querySelector('#szV');
function set(p){
  p=Math.max(60,Math.min(200,Math.round(p)||100));
  r.value=p;v.textContent=p+'%';root.style.setProperty('--z',p/100);
  try{localStorage.setItem(KEY,p)}catch(e){}
}
let saved=100;try{saved=+localStorage.getItem(KEY)||100}catch(e){}
set(saved);
r.oninput=()=>set(+r.value);
bar.querySelector('#szM').onclick=()=>set(+r.value-10);
bar.querySelector('#szP').onclick=()=>set(+r.value+10);
bar.querySelector('#szX').onclick=()=>{bar.hidden=true};
const b=document.createElement('button');b.id='szB';b.textContent='🔠 الحجم';
const clr=document.getElementById('clrBtn');clr.before(b);
b.onclick=()=>{bar.hidden=false};

/* حذف كلشي في الصفحة الحالية (يرجع بزر تراجع) */
const NAME='🗑️ حذف كلشي';let t;
clr.textContent=NAME;
const reset=()=>{clearTimeout(t);delete clr.dataset.sure;clr.textContent=NAME};
clr.onclick=e=>{
  if(!clr.dataset.sure){e.stopPropagation();clr.dataset.sure=1;clr.textContent='⚠️ اضغط مرة ثانية للحذف';t=setTimeout(reset,3000);return}
  reset();
  notes.splice(0).forEach(n=>n.remove());
  for(const k in draftNotes){draftNotes[k].remove();delete draftNotes[k]}
  ed.innerHTML='';gl.innerHTML='';updateBadge();
  ed.dispatchEvent(new Event('input',{bubbles:true}));
};
})();
;
(function(){
const ed=document.getElementById('editor'),pp=document.getElementById('paper');
const viewing=()=>document.body.classList.contains('view');
const soundOn=()=>{try{return localStorage.getItem('goldenPaper.sound')!=='0'}catch(e){return true}};
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const nz=w=>w.replace(/[ً-ْـ​]/g,'').replace(/[ةه]/g,'ه').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').toLowerCase();

/* ---------- الصوت ---------- */
let ac=null;
function actx(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!ac)ac=new C();if(ac.state==='suspended')ac.resume();return ac}
function tn(f,at,d,o={}){const t=ac.currentTime+at,os=ac.createOscillator(),g=ac.createGain();os.type=o.w||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.v||.12,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o.bus||ac.destination);os.start(t);os.stop(t+d+.05)}
const arp=(l,s,d,o)=>l.forEach((f,i)=>tn(f,i*s,d,o));
const SFX={
 laugh:()=>[0,1,2,3,4,5].forEach(i=>tn(520-i*28,i*.13,.11,{w:'triangle',to:360-i*20,v:.16})),
 warn:()=>arp([880,660,880,660],.16,.15,{w:'square',v:.07}),
 danger:()=>[0,.35,.7].forEach(t=>tn(300,t,.32,{w:'sawtooth',to:900,v:.09})),
 hello:()=>arp([659,880,1109],.09,.4,{w:'triangle',v:.1}),
 love:()=>arp([523,659,784,1047],.12,.7,{v:.09}),
 sad:()=>arp([440,415,370,330],.22,.4,{w:'triangle',v:.1}),
 win:()=>{arp([523,659,784,1047],.1,.3,{w:'square',v:.05});arp([1319,1568],.06,.9,{v:.08})},
 calm:()=>arp([392,523,659],.18,1.2,{v:.08}),
 pop:()=>tn(300,0,.14,{to:900,v:.2}),
 sleep:()=>arp([523,392,330],.25,.9,{v:.07}),
 quest:()=>{tn(180,0,.08,{to:90,v:.3,a:.003});arp([784,1175,1568,2349],.07,.7,{w:'triangle',v:.11})},
 trash:()=>{tn(700,0,.28,{to:120,w:'triangle',v:.15});tn(140,.26,.2,{to:50,v:.3});tn(1800,.05,.12,{to:600,w:'square',v:.03})},
 undo:()=>tn(600,0,.18,{to:280,w:'triangle',v:.14})
};
const sfx=k=>{if(soundOn()&&actx())SFX[k]()};

/* ---------- صوت نقرة المهمة ---------- */
ed.addEventListener('click',e=>{const t=e.target.closest('.tk');if(!t||viewing())return;setTimeout(()=>{const d=t.classList.contains('done');sfx(d?'quest':'undo');if(d){burst(t.getBoundingClientRect(),['✨','⭐','✦']);if(navigator.vibrate)navigator.vibrate(30)}},0)});

/* ---------- التفاعلات: [العبارات، الرمز، الشعار، لون، لون، صوت] ---------- */
const R=[
 ['احذر|احذروا|انتبه|انتبهوا|تحذير','⚠️','احذر!','#f2a900','#b35c00','warn'],
 ['خطر|خطير|خطيره','☠️','خطر','#e53935','#7f0000','danger'],
 ['كيفك|شلونك|شخبارك|كيف حالك|وشلونك','👋','أخبارك؟','#2b86ff','#7b2ff7','hello'],
 ['السلام عليكم','🤝','وعليكم السلام','#0f9b8e','#12532a','hello'],
 ['مرحبا|هلا|اهلا|هلو','😄','هلا والله','#ff6b35','#f7418f','hello'],
 ['صباح الخير','🌅','صباح النور','#ffb300','#e65100','love'],
 ['مساء الخير','🌆','مساء النور','#7b4ab8','#2c2a6e','calm'],
 ['تصبح علي خير|تصبحون علي خير','😴','أحلام سعيدة','#4b5bb0','#1e2250','sleep'],
 ['شكرا|مشكور|يعطيك العافيه|تسلم','🙏','العفو','#26a69a','#00695c','love'],
 ['مبروك|الف مبروك|تهانينا','🎉','مبروووك','#e91e63','#6a1b9a','win'],
 ['نجحت|فزت|انجزت','🏆','بطل!','#e0a800','#8a5a00','win'],
 ['كفو|ممتاز|رهيب|ابداع|عاش','👏','كفو','#00a8e8','#6a4cff','win'],
 ['الحمد لله|الحمدلله','🤲','دامت النعم','#43a047','#1b5e20','calm'],
 ['ماشاء الله|ما شاء الله|ماشاءالله','🧿','تبارك الله','#1e88e5','#0d47a1','calm'],
 ['ان شاء الله|انشاءالله|ان شاءالله','🌤️','بإذن الله','#29b6f6','#0277bd','calm'],
 ['سبحان الله','🌌','سبحان الله','#5c6bc0','#1a237e','calm'],
 ['استغفر الله','🤍','غفر الله لك','#66bb6a','#2e7d32','calm'],
 ['احبك|احبج|اشتقت','💖','حب','#ff6f91','#c2185b','love'],
 ['زعلان|حزين|حزينه|مقهور','🥺','هوّن عليك','#607d8b','#263238','sad'],
 ['تعبان|تعبانه|مرهق','🫠','خذ راحة','#8d6e63','#4e342e','sad'],
 ['نعسان|نوم|انام','💤','وقت النوم','#5c6bc0','#283593','sleep'],
 ['جوعان|جوعانه|اكل','🍔','وقت الأكل','#ff8f00','#bf360c','pop'],
 ['قهوه','☕','روّق','#8d5a3a','#3e2723','pop'],
 ['شاي|چاي','🫖','استكانة چاي','#c0662a','#6d2c0a','pop'],
 ['يلا|يالله','🚀','يلا بينا','#7b2ff7','#e91e63','pop'],
 ['تمام|اوكي|اوك|ماشي','👌','تمام','#2e9e5b','#12532a','pop'],
 ['كيفك انت|براحتك|علي كيفك','😎','على كيفك','#00897b','#004d40','pop'],
 ['مستحيل|معقوله|صدمه','😱','معقولة؟!','#ff7043','#4a148c','danger'],
 ['فكره|عندي فكره','💡','فكرة!','#fbc02d','#e65100','hello'],
 ['فلوس|راتب','💸','رزق','#43a047','#827717','win'],
 ['امتحان|اختبار|دراسه','📚','بالتوفيق','#3949ab','#00838f','hello'],
 ['رياضه|تمرين','💪','استمر','#d84315','#6a1b9a','win'],
 ['سفر|مسافر|مسافره','✈️','رحلة سعيدة','#039be5','#01579b','hello'],
 ['عيد|عيدكم مبارك','🎊','كل عام وأنتم بخير','#ab47bc','#e65100','win'],
 ['باي|مع السلامه|الله وياك','🫡','في أمان الله','#546e7a','#1a237e','sleep']
];
const PH=[];
R.forEach(r=>r[0].split('|').forEach(p=>PH.push([nz(p),r])));
PH.sort((a,b)=>b[0].length-a[0].length);
const LAUGH=['😂','ههههه','#ffb300','#f4511e','laugh'];
function match(text){
 const t=nz(text).replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();
 if(!t)return null;
 const last=t.slice(t.lastIndexOf(' ')+1);
 if(/ه{3,}$/.test(last)||/(ha){3,}$/.test(last))return[null,...LAUGH];
 for(const[p,r]of PH){if(t===p||t.endsWith(' '+p)||t.endsWith(' و'+p)||t==='و'+p||(!p.includes(' ')&&last==='ال'+p))return r}
 return null;
}
let rxOn=store.get('goldenPaper.react',true);
function burst(b,icons){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 for(let i=0;i<14;i++){const s=document.createElement('span');s.className='rxp';s.textContent=icons[i%icons.length];s.style.left=(b.left+b.width/2-10)+'px';s.style.top=(b.top)+'px';document.body.appendChild(s);
  const a=Math.random()*6.283,d=40+Math.random()*90;
  s.animate([{transform:'scale(.3)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d-30)+'px) scale(1.2) rotate('+(Math.random()*180-90)+'deg)',opacity:0}],{duration:900+Math.random()*600,easing:'ease-out',fill:'forwards'}).onfinish=()=>s.remove();}
}
function react(r,rect){
 const[,ic,label,c1,c2,snd]=r;
 const el=document.createElement('div');el.className='rxn';el.style.background='linear-gradient(135deg,'+c1+','+c2+')';
 const b=document.createElement('b');b.textContent=ic;el.append(b,document.createTextNode(label));document.body.appendChild(el);
 const w=el.offsetWidth;
 el.style.left=Math.max(6,Math.min(innerWidth-w-6,rect.left-w/2))+'px';el.style.top=Math.max(6,rect.top-52)+'px';
 el.animate([{transform:'scale(.3) translateY(20px)',opacity:0},{transform:'scale(1.15) rotate(-3deg)',opacity:1,offset:.12},{transform:'scale(1) rotate(2deg)',opacity:1,offset:.22},{transform:'scale(1) rotate(0)',opacity:1,offset:.82},{transform:'translateY(-34px) scale(.9)',opacity:0}],{duration:2200,fill:'forwards'}).onfinish=()=>el.remove();
 burst({left:rect.left,top:rect.top,width:0},[ic,'✨']);
 if(r[5]==='danger'||r[5]==='warn'){pp.animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(-4px)'},{transform:'none'}],{duration:350,iterations:2})}
 sfx(snd);
}
function softSpark(b){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 for(let i=0;i<5;i++){const s=document.createElement('span');s.className='rxp';s.textContent='✨';
  s.style.left=(b.left+b.width/2-8+(i-2)*22)+'px';s.style.top=(b.top+b.height/2-8)+'px';s.style.fontSize='13px';
  document.body.appendChild(s);
  s.animate([{transform:'translateY(0) scale(.5)',opacity:0},{opacity:.9,offset:.25},{transform:'translateY(-34px) scale(1)',opacity:0}],{duration:800,delay:i*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'}).onfinish=()=>s.remove();}
}
function calmToast(text,r){
 const el=document.createElement('div');el.textContent=text;
 el.style.cssText='position:fixed;z-index:100005;pointer-events:none;left:50%;top:'+Math.max(10,r.top-54)+'px;padding:8px 18px;border-radius:999px;font:700 15px Tajawal,sans-serif;color:#3b2a05;background:linear-gradient(180deg,#fff4cf,#e6c57d);border:1.5px solid #fff3c4;box-shadow:0 6px 18px rgba(0,0,0,.35);white-space:nowrap;direction:rtl';
 document.body.appendChild(el);
 el.animate([{transform:'translate(-50%,8px)',opacity:0},{transform:'translate(-50%,0)',opacity:1,offset:.18},{transform:'translate(-50%,0)',opacity:1,offset:.75},{transform:'translate(-50%,-8px)',opacity:0}],{duration:1700,easing:'ease-out',fill:'both'}).onfinish=()=>el.remove();
 sfx('win');
}
function textBefore(){
 const s=getSelection();if(!s.rangeCount)return null;
 const n=s.anchorNode,o=s.anchorOffset;if(!n||n.nodeType!==3)return null;
 const r=s.getRangeAt(0).cloneRange();let q=r.getClientRects()[0]||n.parentElement.getBoundingClientRect();
 return{n,o,t:n.data.slice(0,o),rect:q};
}
document.addEventListener('input',e=>{
 if(!rxOn||viewing()||!e.inputType||!e.inputType.startsWith('insert')||!e.data||!/[\s.!?؟،,]$/.test(e.data))return;
 if(!e.target.closest||!e.target.closest('#paper'))return;
 const c=textBefore();if(!c)return;
 const r=match(c.t.slice(-40).split('\n').pop());if(r)react(r,c.rect);
},true);

/* ---------- بطاقتا «مشكلة» و«ماذا لو» ---------- */
const f=(cls,ph)=>'<div class="qf '+cls+'" contenteditable="true" data-ph="'+ph+'"></div>';
const solHTML=()=>'<div class="qi qs"><div class="qt"><span class="qn"></span><span class="qp">0%</span><button class="qrm" data-q="rm" aria-label="حذف">×</button></div>'+f('qsol','اكتب الحل وتفاصيله…')+'<div class="qbar"><i></i></div></div>';
const wiHTML=()=>'<div class="qi qw"><div class="qt"><span class="qn"></span><button class="qrm" data-q="rm" aria-label="حذف">×</button></div><span class="ql">ماذا لو صارت هذي المشكلة؟</span>'+f('qpr','مشكلة تتوقع إنها تصير…')+'<span class="ql">الحل</span>'+f('qan','شلون راح تتصرف؟')+'</div>';
const head=t=>'<div class="qh"><span>'+t+'</span><button class="qdel" data-q="del" aria-label="حذف البطاقة">×</button></div>';
const CARD={
 prob:()=>'<div class="qx" data-k="prob" contenteditable="false">'+head('🧩 المشكلة والحل')+f('qmain','شنو المشكلة؟')+'<div class="qlist">'+solHTML()+solHTML()+'</div><button class="qadd" data-q="add">＋ حل ثانوي</button><div class="qres"></div></div>',
 whatif:()=>'<div class="qx" data-k="whatif" contenteditable="false">'+head('🔭 ماذا لو؟')+'<span class="ql">🎯 الهدف اللي تبيه</span>'+f('qmain','اكتب هدفك…')+'<div class="qlist">'+wiHTML()+'</div><button class="qadd" data-q="add">＋ توقّع جديد</button><div class="qrank"></div><div class="qbar"><i></i></div><div class="qres"></div></div>'
};
const RANKS=[[0,'مبتدئ 🌱'],[1,'جيد 👍'],[2,'جيد جداً ⭐'],[3,'ممتاز 🌟'],[4,'رائع 💫'],[5,'مبدع 🏅'],[7,'أسطوري 👑'],[10,'خارق للعادة 🐉']];
const txt=n=>n?n.textContent.replace(/​/g,'').trim():'';
const put=(n,v)=>{if(n&&n.textContent!==v)n.textContent=v};
const css=(n,w)=>{if(n&&n.style.width!==w)n.style.width=w};
const AR=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر'];
const SIG=[
 [/(^|\s)(و)?(اول|أول|بعدين|بعدها|ثم|خطوه|خطوة)|[0-9٠-٩][\-.)]/,'مرتب على خطوات','قسّمه لخطوات: أولاً… بعدين…'],
 [/اليوم|باچر|باجر|بكر[ةه]|غدا|ساع[ةه]|دقيق[ةه]|اسبوع|أسبوع|شهر|يوميا|كل يوم/,'محدد له وقت','حدد وقت: متى تبدأ ومتى تخلص'],
 [/لان|لأن|حتى|علشان|عشان|لكي|بسبب/,'ذاكر سبب الحل','اكتب ليش هذا الحل ينفع'],
 [/راح|رح |سوف|سأ|(^|\s)(و)?[اأ](سوي|بدا|بدأ|تصل|حاول|كتب|شتري|سأل|تعلم|رتب|روح|حچي|حكي|غير|خصص|وقف)/,'فيه فعل واضح تسويه','ابدأه بفعل واضح: راح أسوي…'],
 [/اذا|إذا|(^|\s)لو\s|بديل|وإلا|والا/,'عنده خطة بديلة','ضيف خطة بديلة: إذا ما نجح أسوي…']
];
function anaSol(t){
 const w=t.split(/\s+/).filter(Boolean).length,has=[],miss=[];
 if(!w)return{score:0,has,miss};
 SIG.forEach(([re,y,n])=>(re.test(t)?has:miss).push(re.test(t)?y:n));
 const sig=has.length;
 if(w>=10)has.push('بيه تفاصيل كافية');else miss.push('زيد تفاصيل أكثر');
 return{score:Math.min(w,25)+sig*12,has,miss};
}
/* وقت فتح كل مستطيل حل (وهو مفتوح للكتابة) */
const openMs=it=>{let o=+it.dataset.o||0;if(it.dataset.fs&&!document.hidden&&it.contains(document.activeElement))o+=Date.now()-(+it.dataset.fs);return o};
const settle=it=>{if(!it.dataset.fs)return;if(it.contains(document.activeElement)||it._f)it.dataset.o=(+it.dataset.o||0)+(Date.now()-it.dataset.fs);delete it.dataset.fs;it._f=0};
pp.addEventListener('focusin',e=>{const it=e.target.closest&&e.target.closest('.qs');if(it&&!viewing()){it.dataset.fs=Date.now();it._f=1}},true);
pp.addEventListener('focusout',e=>{const it=e.target.closest&&e.target.closest('.qs');if(!it)return;it._f=1;settle(it);const box=it.closest('.qx');if(box){calc(box);ed.dispatchEvent(new Event('input',{bubbles:true}))}},true);
document.addEventListener('visibilitychange',()=>{document.querySelectorAll('.qs[data-fs]').forEach(it=>{if(document.hidden){it._f=1;settle(it)}})});
setInterval(()=>{const a=document.activeElement,it=a&&a.closest&&a.closest('.qs');if(it&&!document.hidden){const box=it.closest('.qx');if(box)calc(box)}},1000);
function calc(card){
 const items=[...card.querySelectorAll('.qi')];
 items.forEach((it,i)=>put(it.querySelector('.qn'),(card.dataset.k==='prob'?'الحل ':'التوقّع ')+(AR[i]||i+1)));
 const res=card.querySelector('.qres');
 if(card.dataset.k==='prob'){
  const sc=items.map(it=>txt(it.querySelector('.qsol'))?Math.round(openMs(it)):0);
  const sum=sc.reduce((a,b)=>a+b,0),pc=sc.map(v=>sum?Math.floor(v/sum*100):0);
  if(sum){let left=100-pc.reduce((a,b)=>a+b,0);sc.map((v,i)=>[v/sum*100%1,i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left>0&&sc[i]){pc[i]++;left--}})}
  const used=sc.filter(Boolean).length,max=Math.max(...sc,0),best=used?sc.indexOf(max):-1;
  items.forEach((it,i)=>{put(it.querySelector('.qp'),pc[i]+'%');css(it.querySelector('.qbar i'),pc[i]+'%');it.classList.toggle('best',used>1&&i===best)});
  if(best<0)put(res,'اكتب حل حتى أعطيك رأيي واقتراحي');
  else put(res,'⭐ المقترح: الحل '+(AR[best]||best+1));
 }else{
  const n=items.filter(it=>txt(it.querySelector('.qpr')).length>2&&txt(it.querySelector('.qan')).length>2).length;
  let k=0;RANKS.forEach((r,i)=>{if(n>=r[0])k=i});
  const next=RANKS[k+1],goal=txt(card.querySelector('.qmain'));
  put(card.querySelector('.qrank'),'لقبك: '+RANKS[k][1]);
  css(card.querySelector(':scope>.qbar i'),Math.min(100,n*10)+'%');
  put(res,!goal?'اكتب هدفك أولاً':'استعدادك للهدف '+Math.min(100,n*10)+'% • توقعات كاملة: '+n+(next?' • باقي '+(next[0]-n)+' للقب '+next[1]:' • وصلت أعلى لقب!'));
  const old=card.dataset.lv===undefined?0:+card.dataset.lv;
  if(k!==old){card.dataset.lv=k;if(k>old){clearTimeout(card._t);card._t=setTimeout(()=>{if(!card.isConnected)return;const b=card.querySelector('.qrank').getBoundingClientRect();react([null,'🏆','لقب جديد: '+RANKS[k][1],'#e0a800','#7b2ff7','win'],{left:b.left+b.width/2,top:b.top})},900)}}
 }
}
// نعزل الكتابة داخل البطاقة عن أوامر الورقة (تنحل بالأزرار والشعارات)
let lastKey=0;
['input','beforeinput','keydown'].forEach(type=>pp.addEventListener(type,e=>{
 const box=e.target.closest&&e.target.closest('.qx');if(!box)return;
 e.stopPropagation();
 if(type==='keydown'&&(e.ctrlKey||e.metaKey))return;
 if(type==='input'){
  const it=e.target.closest('.qs'),now=Date.now();
  if(it){const gap=now-lastKey;it.dataset.t=(+it.dataset.t||0)+(gap<4000?gap:500)}
  lastKey=now;
  if(!e.target.textContent.replace(/\n/g,''))e.target.textContent='';
  calc(box);
 }
},true));
pp.addEventListener('paste',e=>{if(e.target.closest&&e.target.closest('.qf')){e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}},true);
ed.addEventListener('click',e=>{
 const box=e.target.closest('.qx');if(!box||viewing())return;
 e.stopPropagation();
 const b=e.target.closest('[data-q]');if(!b)return;
 const a=b.dataset.q;
 if(a==='del'){if(!b.dataset.s){b.dataset.s=1;b.textContent='؟';setTimeout(()=>{delete b.dataset.s;b.textContent='×'},2500);return}box.remove();return}
 const list=box.querySelector('.qlist');
 if(a==='add'){list.insertAdjacentHTML('beforeend',box.dataset.k==='prob'?solHTML():wiHTML());calc(box);list.lastChild.querySelector('.qf').focus();sfx('pop')}
 if(a==='rm'&&list.children.length>1){b.closest('.qi').remove();calc(box)}
});
function insertCard(kind,r){
 const t=document.createElement('template');t.innerHTML=CARD[kind]();const card=t.content.firstChild;
 const tail=document.createTextNode('\n​');
 r.deleteContents();r.insertNode(tail);r.insertNode(card);
 calc(card);
 const c=document.createRange();c.setStart(tail,tail.length);c.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(c);
 card.querySelector('.qf').focus();sfx('hello');card.scrollIntoView({block:'nearest'});
}
ed.addEventListener('input',e=>{
 if(viewing()||e.inputType!=='insertText'||!e.data||!/\s$/.test(e.data))return;
 const c=textBefore();if(!c||!ed.contains(c.n)||c.n.parentElement.closest('.bx,.qx'))return;
 let m=c.t.match(/(?:^|[\s​])((?:ال)?مشكل[ةه])\s$/),kind='prob';
 if(!m){m=c.t.match(/(?:^|[\s​])(ماذا[\s ]+لو[؟?]?)\s$/);kind='whatif'}
 if(!m)return;
 const r=document.createRange();r.setStart(c.n,c.o-m[1].length-1);r.setEnd(c.n,c.o);
 insertCard(kind,r);
});

/* ---------- النوافذ ---------- */
function popup(html){const o=document.createElement('div');o.className='pop';o.hidden=true;o.innerHTML='<div class="pbox">'+html+'</div>';document.body.appendChild(o);o.addEventListener('click',e=>{e.stopPropagation();if(e.target===o||e.target.closest('.cls'))o.hidden=true});return o}

/* ---------- مهامي ---------- */
const TK='goldenPaper.tasks.v1';let tasks=store.get(TK,[]);if(!Array.isArray(tasks))tasks=[];
const tp=popup('<h2>✅ مهامي</h2><div class="row2 tadd"><input maxlength="120" enterkeyhint="done" placeholder="مهمة جديدة…" aria-label="مهمة جديدة"><button type="button" aria-label="إضافة المهمة">＋ أضف</button></div><div class="qsum"></div><div class="scr"><div class="lst"></div><button type="button" class="dnh" hidden></button><div class="lst2" hidden></div></div><button type="button" class="cls">تمام</button>');
const tsBtn=document.createElement('button');tsBtn.id='tsBtn';tsBtn.setAttribute('aria-label','مهامي');tsBtn.innerHTML='📋<span></span>';pp.appendChild(tsBtn);
const bkT=document.createElement('button');bkT.id='bkTasks';bkT.textContent='📋 مهامي';document.getElementById('bkClose').before(bkT);
/* ---------- مستطيل «يومك» ---------- */
const DK='goldenPaper.day.v1',DAY=864e5;
/* [عدد المهام المطلوبة، الاسم] */
const LV=[[0,'خردة 🔩'],[1,'فضة 🥈'],[2,'ذهب 🥇'],[3,'ألماس 💎'],[5,'ألماس ملكي 👑'],[7,'ألماس ناري 🔥'],[10,'ألماس أسطوري 🌌']];
let day=store.get(DK,null);
const fresh=()=>({start:Date.now(),ids:[]});
if(!day||!Array.isArray(day.ids)||!day.start){day=fresh();store.set(DK,day)}
const lvOf=n=>{let k=0;LV.forEach((l,i)=>{if(n>=l[0])k=i});return k};
function gem(l){
 const C=[['#c29a7c','#5c4033'],['#ffffff','#8d9bb0'],['#fff0a8','#c8860a'],['#e4fdff','#1593d6'],['#f0dcff','#7b2ff7'],['#ffe0a0','#e0245e'],['#fffbe0','#7de3ff']][l];
 let h='<svg viewBox="0 0 60 60"><defs><linearGradient id="dg'+l+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+C[0]+'"/><stop offset="1" stop-color="'+C[1]+'"/></linearGradient></defs>';
 const F='fill="url(#dg'+l+')" stroke="#fffbea" stroke-width="1.5" stroke-linejoin="round"';
 if(l>=4)h+='<g class="orb" fill="'+C[0]+'">'+Array.from({length:l*2},(_,i)=>'<path transform="rotate('+(i*360/(l*2))+' 30 30)" d="M30 -3l2.200 6-2.200 4-2.200-4z"/>').join('')+'</g>';
 if(l===0)h+='<path '+F+' d="M25 8h10l1 7 5 2 6-4 6 9-6 5v6l6 5-6 9-6-4-5 3-1 7H25l-1-7-5-3-6 4-6-9 6-5v-6l-6-5 6-9 6 4 5-2z"/><circle cx="30" cy="30" r="8" fill="#2b2118"/><path d="M18 20l7 6M40 42l-5-6" stroke="#2b2118" stroke-width="2"/>';
 else if(l<3)h+='<circle cx="30" cy="30" r="22" '+F+'/><circle cx="30" cy="30" r="16" fill="none" stroke="#fff" stroke-opacity=".7"/><path d="M30 18l3.500 8 8.500.7-6.500 5.600 2 8.500-7.500-4.600-7.500 4.600 2-8.500-6.500-5.600 8.500-.7z" fill="#fffbea"/>';
 else{
  if(l>=5)h+='<path '+F+' d="M12 22L1 12l3 20 12 8zM48 22l11-10-3 20-12 8z"/>';
  h+='<path '+F+' d="M18 13h24l11 13-23 29L7 26z"/><path d="M7 26h46M18 13l-2 13 14 29 14-29-2-13M16 26l14-13 14 13" fill="none" stroke="#fff" stroke-opacity=".8"/>';
  if(l>=4)h+='<path fill="#ffe08a" stroke="#8a5a00" d="M19 12l-2-11 7 5 6-8 6 8 7-5-2 11z"/>';
 }
 return h+'</svg>';
}
const dc=document.createElement('div');dc.id='dayCard';
dc.innerHTML='<div class="dr1"><span class="gem"></span><span class="inf"><small>يومك</small><span class="nm"></span><small class="ct"></small></span><button type="button" class="rs">↻ يوم جديد</button></div><div class="br"><i></i></div><div class="ft"><span class="nx"></span><span class="tm"></span></div>';
document.getElementById('bkTop').after(dc);
const q=c=>dc.querySelector(c);
function drawDay(){
 const n=day.ids.length,l=lvOf(n),nx=LV[l+1];
 if(dc.dataset.l!==String(l)){dc.dataset.l=l;q('.gem').innerHTML=gem(l)}
 put(q('.nm'),LV[l][1]);put(q('.ct'),'مهام منجزة اليوم: '+n);
 css(q('.br i'),(nx?Math.round((n-LV[l][0])/(nx[0]-LV[l][0])*100):100)+'%');
 put(q('.nx'),nx?'باقي '+(nx[0]-n)+' لتوصل '+nx[1]:'وصلت أقوى يوم! 🏆');
 const left=Math.max(0,day.start+DAY-Date.now()),p=v=>String(v).padStart(2,'0');
 put(q('.tm'),'⏳ '+p(Math.floor(left/36e5))+':'+p(Math.floor(left/6e4)%60)+':'+p(Math.floor(left/1e3)%60));
}
function saveDay(){store.set(DK,day);drawDay()}
function expire(){if(Date.now()-day.start>=DAY){day=fresh();saveDay()}}
/* يرجع المستوى الجديد إذا ترقّى اليوم */
function dayMark(t){
 expire();if(!t.id)t.id=Date.now().toString(36)+Math.random().toString(36).slice(2,7);
 const before=lvOf(day.ids.length),i=day.ids.indexOf(t.id);
 if(t.d){if(i<0)day.ids.push(t.id)}else if(i>-1)day.ids.splice(i,1);
 saveDay();const after=lvOf(day.ids.length);return after>before?LV[after][1]:null;
}
let rsT=0;
dc.onclick=e=>{
 e.stopPropagation();const b=e.target.closest('.rs');
 if(!b){bkT.onclick({stopPropagation(){},currentTarget:bkT});return}
 clearTimeout(rsT);
 if(!b.dataset.s){b.dataset.s=1;b.textContent='متأكد؟';rsT=setTimeout(()=>{delete b.dataset.s;b.textContent='↻ يوم جديد'},2800);return}
 delete b.dataset.s;b.textContent='↻ يوم جديد';day=fresh();saveDay();sfx('hello');burst(dc.getBoundingClientRect(),['🌅','✨']);
};
expire();drawDay();setInterval(()=>{expire();drawDay()},1000);

const DAYMS=864e5;
function purge(){const now=Date.now();let ch=false;tasks=tasks.filter(t=>{if(!t.d)return true;if(!t.at){t.at=now;ch=true;return true}if(now-t.at>=DAYMS){ch=true;return false}return true});if(ch)store.set(TK,tasks)}
let dnOpen=false;
const TRASH=`<svg viewBox="0 0 24 24" fill="none" stroke="#fffbea" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g class="lid"><path d="M4 6.5h16M9 6.5V4h6v2.5"/></g><path d="M6 9.5l1 10.5h10l1-10.5z" fill="rgba(255,251,234,.22)"/><path d="M10 12.5v4.5M14 12.5v4.5"/></svg>`;
function trashBtn(d,t){
 const x=document.createElement('button');x.type='button';x.className='tx2';x.innerHTML=TRASH;x.setAttribute('aria-label','حذف المهمة');
 x.onclick=e=>{e.stopPropagation();if(d.classList.contains('bye')||d.classList.contains('fin'))return;x.classList.add('open');d.style.setProperty('--h',d.offsetHeight+'px');d.classList.add('bye');sfx('trash');
  setTimeout(()=>{const k=tasks.indexOf(t);if(k>-1)tasks.splice(k,1);save()},430)};
 return x;
}
let flash=null,addedT=null;
function drawTasks(){
 purge();
 const l=tp.querySelector('.lst'),l2=tp.querySelector('.lst2'),hd=tp.querySelector('.dnh');
 l.textContent='';l2.textContent='';
 const act=tasks.filter(t=>!t.d),dn=tasks.filter(t=>t.d).sort((a,b)=>(b.at||0)-(a.at||0));
 act.forEach((t,i)=>{const d=document.createElement('div');d.className='qtask'+(t===addedT?' newt':'');d.style.setProperty('--i',Math.min(i,8));
  const h=document.createElement('div');h.className='th';
  const q=document.createElement('span');q.className='dia';q.innerHTML='<i>!</i>';
  const n=document.createElement('span');n.className='tn';n.textContent=t.t;
  const c=document.createElement('button');c.type='button';c.className='go';c.textContent='⚔️ أنجزت المهمة';
  c.onclick=e=>{e.stopPropagation();if(d.classList.contains('fin')||d.classList.contains('bye'))return;
   t.d=true;t.at=Date.now();const up=dayMark(t);store.set(TK,tasks);sfx('quest');
   const b=c.getBoundingClientRect(),all=!tasks.some(k=>!k.d);
   softSpark(b);c.textContent='✅ تم';q.firstChild.textContent='✓';
   setTimeout(()=>calmToast(up?'يومك صار '+up+' 🎁':all?'خلصت كل مهامك! 🏆':'اكتملت المهمة ✓',{top:b.top}),250);
   d.style.setProperty('--h',d.offsetHeight+'px');d.classList.add('fin');
   setTimeout(()=>{flash=t;save();flash=null},700)};
  h.append(q,n,trashBtn(d,t));d.append(h,c);l.appendChild(d)});
 dn.forEach(t=>{const d=document.createElement('div');d.className='qtask done qdn'+(t===flash?' newt':'');
  const h=document.createElement('div');h.className='th';
  const q=document.createElement('span');q.className='dia';q.innerHTML='<i>✓</i>';
  const n=document.createElement('span');n.className='tn';n.textContent=t.t;
  const tl=document.createElement('div');tl.className='tl';
  const hrs=Math.max(1,Math.ceil(((t.at||Date.now())+DAYMS-Date.now())/36e5));tl.textContent='تنحذف تلقائيًا بعد '+hrs+' ساعة';
  h.append(q,n,trashBtn(d,t));d.append(h,tl);l2.appendChild(d)});
 hd.hidden=!dn.length;l2.hidden=!dn.length||!dnOpen;
 hd.innerHTML='<span>🏆 المهام المكتملة ('+dn.length+')</span><span>'+(dnOpen?'▾':'◂')+'</span>';
 hd.onclick=e=>{e.stopPropagation();dnOpen=!dnOpen;drawTasks()};
 const done=dn.length;
 tp.querySelector('.qsum').textContent=tasks.length?'أنجزت '+done+' من '+tasks.length:'ما عندك مهام بعد';
 tsBtn.querySelector('span').textContent=act.length||'';
}
function save(){store.set(TK,tasks);drawTasks()}
const tIn=tp.querySelector('.tadd input');
function addTask(){const v=tIn.value.trim();if(!v){tIn.focus();return}const o={t:v,d:false};tasks.push(o);addedT=o;tIn.value='';sfx('pop');save();addedT=null;tp.querySelector('.lst').lastChild.scrollIntoView({block:'nearest'})}
tp.querySelector('.tadd button').onclick=e=>{e.stopPropagation();addTask()};
tp.querySelector('.cls').addEventListener('click',()=>{if(tIn.value.trim())addTask()});
tIn.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addTask()}};
tp.classList.add('tpop');let inT=0;
tsBtn.onclick=bkT.onclick=e=>{
 e.stopPropagation();const btn=e.currentTarget,r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 btn.classList.remove('go');void btn.offsetWidth;btn.classList.add('go');setTimeout(()=>btn.classList.remove('go'),650);
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!still)[0].forEach(d=>{const g=document.createElement('div');g.className='tsring';g.style.cssText='left:'+(cx-24)+'px;top:'+(cy-24)+'px;width:48px;height:48px';document.body.appendChild(g);g.animate([{transform:'scale(.6)',opacity:1},{transform:'scale(2.4)',opacity:0}],{duration:550,delay:d,easing:'ease-out',fill:'both'}).onfinish=()=>g.remove()});
 sfx('hello');
 setTimeout(()=>{drawTasks();tp.style.setProperty('--fx',(cx-innerWidth/2)+'px');tp.style.setProperty('--fy',(cy-innerHeight/2)+'px');tp.hidden=false;tp.classList.add('in');clearTimeout(inT);inT=setTimeout(()=>tp.classList.remove('in'),1800)},still?0:120);
};
drawTasks();
setInterval(()=>{const n=tasks.length;purge();if(tasks.length!==n)drawTasks()},60000);

/* ---------- مكتبة الموسيقى: [الاسم، السلالم، طول المقطع، آلة، نمط النغمات، خطوة] ---------- */
const M=[
 ['🌙 ليل هادئ',[[48,64,67,71],[45,64,67,72],[41,64,69,72],[43,62,67,71]],4,'sine',[1,2,3,2,1,3],.66],
 ['🌸 ربيع',[[48,64,67,72],[43,62,67,71],[45,64,69,72],[41,65,69,72]],3.2,'triangle',[1,2,3,1,3,2,3,2],.4],
 ['🌧️ مطر',[[45,60,64,69],[41,60,65,69],[48,60,64,67],[43,59,62,67]],4,'sine',[3,2,1,3,2,1,3,2,1,2,3,2],.33],
 ['🏜️ ليالي الشرق',[[50,62,63,66],[50,67,69,70],[48,63,67,72],[50,62,66,69]],3.6,'triangle',[1,2,3,2,3,1,2],.5],
 ['⚔️ مغامرة',[[45,57,60,64],[41,57,60,65],[43,59,62,67],[40,56,59,64]],2.4,'sawtooth',[1,1,2,1,3,1,2,3],.3],
 ['👑 قصر ملكي',[[48,60,64,67],[53,60,65,69],[55,62,67,71],[48,64,67,72]],3,'square',[1,2,3,2,3,3],.5],
 ['🌊 أمواج',[[41,57,64,69],[43,59,62,69],[40,55,62,67],[45,60,64,71]],6,'sine',[1,2,3,2],1.4],
 ['🎠 صندوق الأحلام',[[60,72,76,79],[57,72,76,81],[53,72,77,81],[55,71,74,79]],2.4,'sine',[1,2,3,2,1,2,3,2],.3],
 ['📚 تركيز',[[43,59,62,66],[48,59,64,67],[45,60,64,67],[50,60,66,69]],4.8,'triangle',[1,3,2],1.6],
 ['✨ فضاء',[[36,67,74,79],[34,65,72,77],[39,70,74,82],[41,69,76,81]],7,'sine',[3,1,2],2.3]
];
const hz=m=>440*Math.pow(2,(m-69)/12);
let mu=null;
function stopM(){if(!mu)return;const m=mu;mu=null;clearInterval(m.t);m.bus.gain.cancelScheduledValues(ac.currentTime);m.bus.gain.setTargetAtTime(0,ac.currentTime,.2);setTimeout(()=>{m.bus.disconnect();m.fb.disconnect()},1200)}
function playM(i){
 stopM();if(!actx())return;
 const[,ch,len,w,pat,step]=(typeof i==='string'?lvS[+i.slice(1)]:M[i]),soft=w==='square'||w==='sawtooth'?.4:1;
 const bus=ac.createGain();bus.gain.setValueAtTime(.0001,ac.currentTime);bus.gain.exponentialRampToValueAtTime(.8,ac.currentTime+1);
 const dl=ac.createDelay(1),fb=ac.createGain();dl.delayTime.value=.4;fb.gain.value=.25;bus.connect(ac.destination);bus.connect(dl);dl.connect(fb);fb.connect(dl);fb.connect(ac.destination);
 let k=0,next=ac.currentTime+.05;
 const bar=()=>{const c=ch[k++%ch.length],at=Math.max(0,next-ac.currentTime);
  tn(hz(c[0]),at,len*1.1,{v:.09,a:len*.2,bus});
  c.slice(1).forEach(m=>tn(hz(m),at,len*1.1,{w:'triangle',v:.016,a:len*.3,bus}));
  pat.forEach((j,n)=>{if(n*step<len)tn(hz(c[j]+(c[0]>=53?0:12)),at+n*step,Math.max(.5,step*2.2),{w,v:.045*soft,a:.02,bus})});
  next+=len};
 const tick=()=>{if(next<ac.currentTime)next=ac.currentTime+.05;while(next<ac.currentTime+1)bar()};
 tick();mu={i,bus,fb,t:setInterval(tick,250)};
}
const mp=popup('<h2>🎵 الموسيقى</h2><div class="lst"></div><div class="row2"><button type="button" class="stp" style="flex:1">⏸ إيقاف</button><button type="button" class="cls" style="flex:1">تمام</button></div>');
const muB=document.getElementById('muB');
function drawM(){const l=mp.querySelector('.lst');l.textContent='';M.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x[0];if(mu&&mu.i===i)b.className='on';b.onclick=e=>{e.stopPropagation();playM(i);drawM()};l.appendChild(b)});muB.classList.toggle('on',!!mu);muB.textContent=mu?'🎶 تعمل':'🎵 موسيقى'}
mp.querySelector('.stp').onclick=e=>{e.stopPropagation();stopM();drawM()};
muB.onclick=e=>{e.stopPropagation();drawM();mp.hidden=false};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});

/* ---------- القائمة والتعليمات ---------- */
const menu=document.getElementById('menuPop');
const rb=document.createElement('button');rb.id='rxBtn';const lab=()=>rb.textContent=rxOn?'😂 التفاعلات: شغالة':'😶 التفاعلات: متوقفة';lab();
rb.onclick=()=>{rxOn=!rxOn;store.set('goldenPaper.react',rxOn);lab()};menu.insertBefore(rb,document.getElementById('helpBtn'));
const hb=document.getElementById('hlpBody');
if(hb)hb.insertAdjacentHTML('afterbegin','<div class="gt">الجديد</div><div class="it">اكتب «مشكلة» ثم مسافة: بطاقة حلول بنسب، وتقترح الأفضل</div><div class="it">اكتب «ماذا لو» ثم مسافة: هدف وتوقعات وألقاب</div><div class="it">اكتب ههههه أو احذر أو خطر أو كيفك ثم مسافة وشوف التفاعل</div><div class="it">زر 📋 لمهامك، وزر 🎵 لاختيار الموسيقى</div><div class="it">زر 🏅 المستوى: خط وأغنية خاصة بمستوى يومك، وتتغير كل ما ترقّيت</div>');

/* ---------- زر المستوى: خط وأغنية لكل مستوى ---------- */
const lvF=[
 ['Almarai','المراعي',"'Almarai','Tajawal',sans-serif"],
 ['Cairo','القاهرة',"'Cairo','Tajawal',sans-serif"],
 ['Amiri','أميري',"'Amiri','Noto Naskh Arabic',serif"],
 ['El Messiri','المسيري',"'El Messiri','Tajawal',sans-serif"],
 ['Aref Ruqaa','عارف رقعة',"'Aref Ruqaa','Amiri',serif"],
 ['Lalezar','لاله زار',"'Lalezar','Tajawal',sans-serif"],
 ['Mirza','ميرزا',"'Mirza','Amiri',serif"]
];
/* نفس صيغة المكتبة: [الاسم، السلالم، طول المقطع، آلة، نمط النغمات، خطوة] */
const lvS=[
 ['🔩 صدى الحديد',[[45,57,60,64],[43,55,59,62],[41,53,57,60],[40,52,56,59]],4.8,'square',[1,1,3,1],.6],
 ['🥈 ضوء الفضة',[[48,64,67,72],[43,62,67,71],[45,64,69,72],[41,65,69,72]],4,'triangle',[1,2,3,2],.5],
 ['🥇 شمس الذهب',[[52,64,68,71],[47,63,66,71],[49,64,68,73],[44,63,68,71]],3.2,'triangle',[1,2,3,2,3,1],.4],
 ['💎 بريق الألماس',[[57,69,72,76],[53,69,72,77],[55,67,71,74],[52,68,71,76]],2.4,'sine',[1,2,3,2,3,2,1,2],.22],
 ['👑 نشيد الملوك',[[50,62,65,69],[46,62,65,70],[48,60,64,67],[45,61,64,69]],3.6,'sawtooth',[1,2,3,2,3,3],.45],
 ['🔥 لهيب الأبطال',[[40,52,55,59],[43,55,59,62],[38,50,54,57],[45,57,61,64]],1.6,'sawtooth',[1,1,2,1,3,1,2,3],.2],
 ['🌌 أسطورة النجوم',[[36,60,67,72],[41,60,65,72],[43,62,67,74],[40,64,67,76]],4,'sine',[1,2,3,2,3,2],.5]
];
const lvA=['#c29a7c','#cfd8e8','#ffd84a','#7de3ff','#c79bff','#ff7a45','#a8fff0'];
let lvFontOn=!!store.get('goldenPaper.lvFont',false),lvLast=-1;
const lvEd=document.getElementById('editor');
function applyLvFont(){const l=lvOf(day.ids.length);if(lvFontOn)lvEd.style.fontFamily=lvF[l][2];else lvEd.style.removeProperty('font-family')}
const lvPop=popup('<h2>🏅 مستوى يومك</h2><div class="scr"><div class="lvc"><span class="gm"></span><span><b class="lvn"></b><small class="lvx"></small></span></div><div class="lvsec"><div class="lvt">✍️ خط المستوى</div><div class="lvprev">خلّك ثابت.. ويومك يلمع ✨</div><div class="lvrow"><span class="lfn"></span></div><button type="button" class="lvb lvf"></button></div><div class="lvsec"><div class="lvt">🎵 أغنية المستوى</div><div class="lvrow"><span class="lsn"></span></div><button type="button" class="lvb lvs"></button></div><div class="lvsec"><div class="lvt">المستويات</div><div class="lvl"></div></div></div><button type="button" class="cls">تمام</button>');
function drawLv(){
 const n=day.ids.length,l=lvOf(n),nx=LV[l+1],A=lvA[l],g=k=>lvPop.querySelector(k);
 g('.lvc').style.setProperty('--a',A);g('.lvc').style.setProperty('--g',A+'66');
 g('.gm').innerHTML=gem(l).replace(/dg(\d)/g,'lg$1');
 g('.lvn').textContent=LV[l][1];
 g('.lvx').textContent='أنجزت '+n+' اليوم'+(nx?' • باقي '+(nx[0]-n)+' لتوصل '+nx[1]:' • أقوى مستوى 🏆');
 g('.lvprev').style.fontFamily=lvF[l][2];
 g('.lfn').textContent='الخط: '+lvF[l][1];
 const fb=g('.lvf');fb.textContent=lvFontOn?'✅ الخط مطبّق • اضغط للإيقاف':'✍️ طبّق الخط على الورقة';fb.classList.toggle('on',lvFontOn);
 g('.lsn').textContent=lvS[l][0];
 const sb=g('.lvs'),pl=!!(mu&&mu.i==='L'+l);sb.textContent=pl?'⏸ إيقاف الأغنية':'▶ شغّل الأغنية';sb.classList.toggle('on',pl);
 const L=g('.lvl');L.textContent='';
 LV.forEach((x,i)=>{const r=document.createElement('div');r.className='lvrow'+(i>l?' lk':'');const a=document.createElement('span'),b=document.createElement('span');a.textContent=x[1];b.textContent=i>l?'🔒 '+x[0]+' مهام':(i===l?'⭐ مستواك':'✓');r.append(a,b);L.appendChild(r)});
}
lvPop.querySelector('.lvf').onclick=e=>{e.stopPropagation();lvFontOn=!lvFontOn;store.set('goldenPaper.lvFont',lvFontOn);applyLvFont();sfx('pop');drawLv()};
lvPop.querySelector('.lvs').onclick=e=>{e.stopPropagation();const k='L'+lvOf(day.ids.length);if(mu&&mu.i===k)stopM();else playM(k);drawM();drawLv()};
document.getElementById('lvBtn').onclick=e=>{e.stopPropagation();expire();drawLv();lvPop.hidden=false};
applyLvFont();
setInterval(()=>{const l=lvOf(day.ids.length);if(l!==lvLast){lvLast=l;applyLvFont();if(!lvPop.hidden)drawLv()}},1000);
})();
;
(function(){
var B64="PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImFyIiBkaXI9InJ0bCI+CjxoZWFkPgo8bWV0YSBjaGFyc2V0PSJ1dGYtOCI+CjxtZXRhIG5hbWU9InZpZXdwb3J0IiBjb250ZW50PSJ3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MSwgdmlld3BvcnQtZml0PWNvdmVyIj4KPHRpdGxlPti12KfZhti5INin2YTZhdit2KrZiNmJPC90aXRsZT4KPHN0eWxlPgo6cm9vdHstLWJnOiNGNkYyRkY7LS1pbms6IzFCMTczODstLXNvZnQ6IzVCNTU4MDstLWNhcmQ6I0ZGRkZGRjstLWxpbmU6I0Q5RDBGNTstLXN0YXI6I0ZGQjgwMDstLWJ0bjojMUIxNzM4Oy0tYnRuLWluazojRkZGRkZGOwpib3gtc2l6aW5nOmJvcmRlci1ib3g7cGFkZGluZy10b3A6ZW52KHNhZmUtYXJlYS1pbnNldC10b3AsMHB4KTtwYWRkaW5nLWJvdHRvbTplbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSwwcHgpO2NvbG9yLXNjaGVtZTpsaWdodH0KQG1lZGlhIChwcmVmZXJzLWNvbG9yLXNjaGVtZTpkYXJrKXs6cm9vdDpub3QoW2RhdGEtdGhlbWU9ImxpZ2h0Il0pey0tYmc6IzE3MTQyQjstLWluazojRjNFRUZGOy0tc29mdDojQTlBMkQwOy0tY2FyZDojMjIxRTNEOy0tbGluZTojM0EzNDYzOy0tc3RhcjojRkZDOTNDOy0tYnRuOiNGRkM5M0M7LS1idG4taW5rOiMxNzE0MkI7Y29sb3Itc2NoZW1lOmRhcmt9fQo6cm9vdFtkYXRhLXRoZW1lPSJkYXJrIl17LS1iZzojMTcxNDJCOy0taW5rOiNGM0VFRkY7LS1zb2Z0OiNBOUEyRDA7LS1jYXJkOiMyMjFFM0Q7LS1saW5lOiMzQTM0NjM7LS1zdGFyOiNGRkM5M0M7LS1idG46I0ZGQzkzQzstLWJ0bi1pbms6IzE3MTQyQjtjb2xvci1zY2hlbWU6ZGFya30KaHRtbHtzY3JvbGwtcGFkZGluZy10b3A6ZW52KHNhZmUtYXJlYS1pbnNldC10b3AsMHB4KX0KKntib3gtc2l6aW5nOmJvcmRlci1ib3h9CmJvZHl7bWFyZ2luOjA7YmFja2dyb3VuZDp2YXIoLS1iZyk7Y29sb3I6dmFyKC0taW5rKTtmb250LWZhbWlseTonVGFqYXdhbCcsc3lzdGVtLXVpLCdTZWdvZSBVSScsVGFob21hLHNhbnMtc2VyaWY7bWluLWhlaWdodDoxMDB2aDtkaXNwbGF5OmZsZXh9Ci5zY3JlZW57ZGlzcGxheTpub25lO2ZsZXg6MTtmbGV4LWRpcmVjdGlvbjpjb2x1bW47YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7cGFkZGluZzozMnB4IDI0cHg7dGV4dC1hbGlnbjpjZW50ZXI7bWF4LXdpZHRoOjUyMHB4O21hcmdpbjowIGF1dG87d2lkdGg6MTAwJX0KLnNjcmVlbi5vbntkaXNwbGF5OmZsZXh9Cmgxe2ZvbnQtc2l6ZToyLjZyZW07Zm9udC13ZWlnaHQ6OTAwO21hcmdpbjowIDAgMTJweDtsaW5lLWhlaWdodDoxLjJ9CnB7Zm9udC1zaXplOjEuMTVyZW07bGluZS1oZWlnaHQ6MS45O2NvbG9yOnZhcigtLXNvZnQpO21hcmdpbjowIDAgMjhweDttYXgtd2lkdGg6MzRjaH0KYnV0dG9ue2ZvbnQ6aW5oZXJpdDtmb250LXdlaWdodDo3MDA7Zm9udC1zaXplOjEuMnJlbTtiYWNrZ3JvdW5kOnZhcigtLWJ0bik7Y29sb3I6dmFyKC0tYnRuLWluayk7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czoxNHB4O3BhZGRpbmc6MTZweCA0NHB4O2N1cnNvcjpwb2ludGVyO21pbi1oZWlnaHQ6NTJweH0KYnV0dG9uOmZvY3VzLXZpc2libGV7b3V0bGluZTozcHggc29saWQgdmFyKC0tc3Rhcik7b3V0bGluZS1vZmZzZXQ6M3B4fQpidXR0b24uZ2hvc3R7YmFja2dyb3VuZDp0cmFuc3BhcmVudDtjb2xvcjp2YXIoLS1pbmspO2JvcmRlcjoycHggc29saWQgdmFyKC0tbGluZSk7bWFyZ2luLXRvcDoxMnB4fQpidXR0b246ZGlzYWJsZWR7b3BhY2l0eTouNDtjdXJzb3I6bm90LWFsbG93ZWR9Ci5zdGFye3dpZHRoOjk2cHg7aGVpZ2h0Ojk2cHg7bWFyZ2luLWJvdHRvbToyMHB4O2ZpbGw6dmFyKC0tc3Rhcil9Ci5wdWxzZXthbmltYXRpb246cHVsc2UgMi40cyBlYXNlLWluLW91dCBpbmZpbml0ZX0KQGtleWZyYW1lcyBwdWxzZXswJSwxMDAle3RyYW5zZm9ybTpzY2FsZSgxKSByb3RhdGUoMCl9NTAle3RyYW5zZm9ybTpzY2FsZSgxLjEyKSByb3RhdGUoOGRlZyl9fQpAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246cmVkdWNlKXsucHVsc2V7YW5pbWF0aW9uOm5vbmV9fQouYnViYmxle2JhY2tncm91bmQ6dmFyKC0tY2FyZCk7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1saW5lKTtib3JkZXItcmFkaXVzOjE4cHg7cGFkZGluZzoyMnB4IDIwcHg7bWFyZ2luLWJvdHRvbToyOHB4fQouYnViYmxlIHB7bWFyZ2luOjAgMCAxNHB4O2NvbG9yOnZhcigtLWluayk7bWF4LXdpZHRoOm5vbmV9Ci5idWJibGUgcDpsYXN0LWNoaWxke21hcmdpbjowfQojc01pbmUsI3NFYXN5e2p1c3RpZnktY29udGVudDpmbGV4LXN0YXJ0O3BhZGRpbmctdG9wOjI4cHg7cGFkZGluZy1pbmxpbmUtc3RhcnQ6NTZweH0KI3Mze2p1c3RpZnktY29udGVudDpmbGV4LXN0YXJ0O3BhZGRpbmctdG9wOjI4cHg7cGFkZGluZy1pbmxpbmUtc3RhcnQ6NTZweH0KI3M0e2p1c3RpZnktY29udGVudDpmbGV4LXN0YXJ0O3BhZGRpbmctdG9wOjI4cHg7cGFkZGluZy1pbmxpbmUtc3RhcnQ6NTZweH0KI3M0IHAubGVhZHttYXgtd2lkdGg6bm9uZTttYXJnaW4tYm90dG9tOjE2cHh9CiNzNCAjY2hvc2Vue3dpZHRoOjEwMCU7dGV4dC1hbGlnbjpzdGFydDttYXJnaW4tYm90dG9tOjEycHh9CmJ1dHRvbi5pY29uYnRue3dpZHRoOjQ4cHg7aGVpZ2h0OjQ4cHg7cGFkZGluZzowO21hcmdpbjowO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtib3JkZXItcmFkaXVzOjUwJX0KLnRhYnN7ZGlzcGxheTpmbGV4O2dhcDo4cHg7d2lkdGg6MTAwJTttYXJnaW46MTRweCAwfQoudGFie2ZsZXg6MTtwYWRkaW5nOjEycHggNnB4O2ZvbnQtc2l6ZToxcmVtO2JhY2tncm91bmQ6dHJhbnNwYXJlbnQ7Y29sb3I6dmFyKC0taW5rKTtib3JkZXI6MnB4IHNvbGlkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MTJweH0KLnRhYi5vbntiYWNrZ3JvdW5kOnZhcigtLWJ0bik7Y29sb3I6dmFyKC0tYnRuLWluayk7Ym9yZGVyLWNvbG9yOnZhcigtLWJ0bil9Ci5maWVsZHtkaXNwbGF5OmJsb2NrO3dpZHRoOjEwMCU7Zm9udDppbmhlcml0O2ZvbnQtc2l6ZToxLjA1cmVtO2JhY2tncm91bmQ6dHJhbnNwYXJlbnQ7Y29sb3I6dmFyKC0taW5rKTtib3JkZXI6MXB4IHNvbGlkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MTBweDtwYWRkaW5nOjEwcHg7bWFyZ2luLXRvcDo4cHh9CnRleHRhcmVhLmZpZWxke21pbi1oZWlnaHQ6OTZweDtyZXNpemU6dmVydGljYWw7bGluZS1oZWlnaHQ6MS45fQouYW5ze2Rpc3BsYXk6ZmxleDtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwO2p1c3RpZnktY29udGVudDpjZW50ZXI7bWFyZ2luLWJvdHRvbToyMHB4fQouYW5zIGJ1dHRvbntwYWRkaW5nOjE0cHggMjJweH0KLnJte21hcmdpbi10b3A6OHB4O3BhZGRpbmc6NnB4IDE0cHg7bWluLWhlaWdodDozNnB4O2ZvbnQtc2l6ZTouOXJlbX0KI3MzIGgxe2ZvbnQtc2l6ZToxLjhyZW19CiNzMyBwLmxlYWR7bWF4LXdpZHRoOm5vbmU7bWFyZ2luLWJvdHRvbToyMHB4fQouaWRlYXtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2JvcmRlcjoycHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoxNnB4O3BhZGRpbmc6MTRweDttYXJnaW4tYm90dG9tOjE0cHg7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0fQouaWRlYS5iZXN0e2JvcmRlci1jb2xvcjp2YXIoLS1zdGFyKX0KLmlkZWEuc3Vne3Bvc2l0aW9uOnJlbGF0aXZlO2JvcmRlci1jb2xvcjp2YXIoLS1zdGFyKSFpbXBvcnRhbnQ7Ym94LXNoYWRvdzowIDAgMCAycHggdmFyKC0tc3RhciksMCAwIDI2cHggcmdiYSgyNTUsMjAwLDYwLC41NSkhaW1wb3J0YW50O2FuaW1hdGlvbjpzdWdHbG93IDEuOHMgZWFzZS1pbi1vdXQgaW5maW5pdGV9Ci5zdWdUYWd7cG9zaXRpb246YWJzb2x1dGU7dG9wOi0xM3B4O2luc2V0LWlubGluZS1lbmQ6MTRweDt6LWluZGV4OjI7ZGlzcGxheTppbmxpbmUtZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjZweDtwYWRkaW5nOjVweCAxNHB4O2JvcmRlci1yYWRpdXM6OTk5cHg7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCNGRkU1OEEsI0ZGQjgwMCk7Y29sb3I6IzJhMWQwMDtmb250OjkwMCAuOTVyZW0gJ1RhamF3YWwnLHNhbnMtc2VyaWY7Ym94LXNoYWRvdzowIDRweCAxMnB4IHJnYmEoMCwwLDAsLjQ1KTtwb2ludGVyLWV2ZW50czpub25lfQouaWRlYS5zdWcgLnBpY2t7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCNGRkU1OEEsI0ZGQjgwMCk7Y29sb3I6IzJhMWQwMDtib3JkZXItY29sb3I6I2ZmZjNjNDtmb250LXdlaWdodDo5MDA7Ym94LXNoYWRvdzowIDAgMTRweCByZ2JhKDI1NSwyMDAsNjAsLjcpfQpAa2V5ZnJhbWVzIHN1Z0dsb3d7MCUsMTAwJXtib3gtc2hhZG93OjAgMCAwIDJweCB2YXIoLS1zdGFyKSwwIDAgMTRweCByZ2JhKDI1NSwyMDAsNjAsLjM1KX01MCV7Ym94LXNoYWRvdzowIDAgMCAycHggdmFyKC0tc3RhciksMCAwIDMwcHggcmdiYSgyNTUsMjAwLDYwLC43NSl9fQpAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246cmVkdWNlKXsuaWRlYS5zdWd7YW5pbWF0aW9uOm5vbmV9fQouaWRlYT5sYWJlbHtkaXNwbGF5OmJsb2NrO2ZvbnQtd2VpZ2h0OjcwMDttYXJnaW4tYm90dG9tOjhweH0KLmJveHtib3JkZXI6MXB4IHNvbGlkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MTBweH0KLmJveDpmb2N1cy13aXRoaW57Ym9yZGVyLWNvbG9yOnZhcigtLXN0YXIpfQouZWRpdG9ye21pbi1oZWlnaHQ6OTZweDtwYWRkaW5nOjEwcHg7Zm9udC1zaXplOjEuMDVyZW07bGluZS1oZWlnaHQ6Mi4xO291dGxpbmU6bm9uZTt3aGl0ZS1zcGFjZTpwcmUtd3JhcDtjb2xvcjp2YXIoLS1pbmspfQouZWRpdG9yOmVtcHR5OjpiZWZvcmV7Y29udGVudDphdHRyKGRhdGEtcGgpO2NvbG9yOnZhcigtLXNvZnQpfQouY2hpcHN7ZGlzcGxheTpmbGV4O2ZsZXgtd3JhcDp3cmFwO2dhcDo4cHg7bWFyZ2luOjEwcHggMH0KLmNoaXAsLnBpY2t7Zm9udC1zaXplOi45NXJlbTtwYWRkaW5nOjhweCAxNHB4O21pbi1oZWlnaHQ6NDBweDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2NvbG9yOnZhcigtLXNvZnQpO2JvcmRlcjoycHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czo5OTlweH0KLmNoaXAub24sLmlkZWEuYmVzdCAucGlja3tiYWNrZ3JvdW5kOnZhcigtLXN0YXIpO2NvbG9yOiMxQjE3Mzg7Ym9yZGVyLWNvbG9yOnZhcigtLXN0YXIpfQoucGlja3tjb2xvcjp2YXIoLS1pbmspO2JvcmRlci1yYWRpdXM6MTBweH0KLmJhcnt0b3VjaC1hY3Rpb246bm9uZTtjdXJzb3I6Z3JhYjt1c2VyLXNlbGVjdDpub25lOy13ZWJraXQtdXNlci1zZWxlY3Q6bm9uZX0KLmJhci5kb25le29wYWNpdHk6LjU7Y3Vyc29yOmRlZmF1bHR9Ci5lZGl0b3IgLmNoaXB7ZGlzcGxheTppbmxpbmUtYmxvY2s7bWFyZ2luOjAgM3B4O21pbi1oZWlnaHQ6MDtwYWRkaW5nOjFweCAxMnB4O2ZvbnQtc2l6ZTouOXJlbTtmb250LWZhbWlseTppbmhlcml0O2ZvbnQtd2VpZ2h0OjcwMDt2ZXJ0aWNhbC1hbGlnbjptaWRkbGU7bGluZS1oZWlnaHQ6MS43fQouZ2hvc3RiYXJ7cG9zaXRpb246Zml4ZWQ7dHJhbnNmb3JtOnRyYW5zbGF0ZSgtNTAlLC01MCUpO3otaW5kZXg6NTA7cG9pbnRlci1ldmVudHM6bm9uZTtiYWNrZ3JvdW5kOnZhcigtLXN0YXIpO2NvbG9yOiMxQjE3Mzg7Ym9yZGVyLWNvbG9yOnZhcigtLXN0YXIpfQouaGludHtjb2xvcjp2YXIoLS1zb2Z0KTtmb250LXNpemU6MXJlbTttYXJnaW46OHB4IDAgMTRweDttaW4taGVpZ2h0OjEuNWVtfQouaWRlYXtzY3JvbGwtbWFyZ2luLXRvcDoxMnB4fQojY2hvc2Vue2JhY2tncm91bmQ6dmFyKC0tY2FyZCk7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1zdGFyKTtib3JkZXItcmFkaXVzOjE2cHg7cGFkZGluZzoxNnB4O21hcmdpbi1ib3R0b206MjRweDtjb2xvcjp2YXIoLS1pbmspO2xpbmUtaGVpZ2h0OjEuOH0KLmVkaXRvci5iaWd7bWluLWhlaWdodDoyNjBweDt0ZXh0LWFsaWduOnN0YXJ0fQouZWRpdG9yLm1hcmtpbmd7dG91Y2gtYWN0aW9uOm5vbmU7dXNlci1zZWxlY3Q6bm9uZTstd2Via2l0LXVzZXItc2VsZWN0Om5vbmU7Y3Vyc29yOmNyb3NzaGFpcn0KbWFya3tiYWNrZ3JvdW5kOnZhcigtLXN0YXIpO2NvbG9yOiMxQjE3Mzg7Ym9yZGVyLXJhZGl1czo0cHg7Y3Vyc29yOnBvaW50ZXJ9Cm1hcmsuc2F2ZWR7YmFja2dyb3VuZDojN0M1Q0ZGO2NvbG9yOiNmZmZ9Ci5lZGl0b3IuYmlnLm1hcmtpbmd7bGluZS1oZWlnaHQ6Mi42fQptYXJre3Bvc2l0aW9uOnJlbGF0aXZlfQptYXJrW2RhdGEtbl06OmJlZm9yZXtjb250ZW50OmF0dHIoZGF0YS1uKTtwb3NpdGlvbjphYnNvbHV0ZTtib3R0b206Y2FsYygxMDAlIC0gNHB4KTtpbnNldC1pbmxpbmUtc3RhcnQ6MDttaW4td2lkdGg6MThweDtoZWlnaHQ6MThweDtwYWRkaW5nOjAgNHB4O2JvcmRlci1yYWRpdXM6OXB4O2JhY2tncm91bmQ6dmFyKC0taW5rKTtjb2xvcjp2YXIoLS1iZyk7Zm9udC1zaXplOi43NXJlbTtmb250LXdlaWdodDo3MDA7bGluZS1oZWlnaHQ6MThweDt0ZXh0LWFsaWduOmNlbnRlcjtwb2ludGVyLWV2ZW50czpub25lfQojdHJhaWx7cG9zaXRpb246Zml4ZWQ7aW5zZXQ6MDt3aWR0aDoxMDAlO2hlaWdodDoxMDAlO3BvaW50ZXItZXZlbnRzOm5vbmU7ei1pbmRleDo2MH0KI3RyYWlsIHBvbHlsaW5le2ZpbGw6bm9uZTtzdHJva2U6dmFyKC0tc3Rhcik7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtvcGFjaXR5Oi42fQoucGlue3Bvc2l0aW9uOnJlbGF0aXZlfQoucGluOjpiZWZvcmV7Y29udGVudDonJzt3aWR0aDoxLjdyZW07aGVpZ2h0OjEuN3JlbTtiYWNrZ3JvdW5kOnVybCgiZGF0YTppbWFnZS9zdmcreG1sLCUzQ3N2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCclM0UlM0NkZWZzJTNFJTNDbGluZWFyR3JhZGllbnQgaWQ9J2cnIHgxPScwJyB5MT0nMCcgeDI9JzAnIHkyPScxJyUzRSUzQ3N0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPSclMjNGRkYzQzQnLyUzRSUzQ3N0b3Agb2Zmc2V0PScuNDUnIHN0b3AtY29sb3I9JyUyM0YzRDI3QScvJTNFJTNDc3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyUyM0M5OTYyRScvJTNFJTNDL2xpbmVhckdyYWRpZW50JTNFJTNDL2RlZnMlM0UlM0NwYXRoIGQ9J00xMiAyMi42QzEyIDIyLjYgNC4yIDE1LjIgNC4yIDkuM0E3LjggNy44IDAgMCAxIDE5LjggOS4zQzE5LjggMTUuMiAxMiAyMi42IDEyIDIyLjZaJyBmaWxsPSd1cmwoJTIzZyknIHN0cm9rZT0nJTIzMkIyMzUwJyBzdHJva2Utd2lkdGg9JzEuMycgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCcvJTNFJTNDY2lyY2xlIGN4PScxMicgY3k9JzkuMycgcj0nNC4xJyBmaWxsPSclMjMyQjIzNTAnLyUzRSUzQ3BhdGggZD0nTTEyIDUuOUwxNC42IDkuM0wxMiAxMi43TDkuNCA5LjNaJyBmaWxsPSclMjNGRkYzQzQnLyUzRSUzQ3BhdGggZD0nTTEyIDcuNkwxMy4xIDkuM0wxMiAxMUwxMC45IDkuM1onIGZpbGw9JyUyM0M5OTYyRScvJTNFJTNDL3N2ZyUzRSIpIGNlbnRlci9jb250YWluIG5vLXJlcGVhdDtwb3NpdGlvbjphYnNvbHV0ZTtsZWZ0OjA7Ym90dG9tOmNhbGMoMTAwJSAtIDNweCk7bGluZS1oZWlnaHQ6MTtjdXJzb3I6Z3JhYjt6LWluZGV4OjU7ZmlsdGVyOmRyb3Atc2hhZG93KDAgMnB4IDNweCByZ2JhKDAsMCwwLC42NSkpIGRyb3Atc2hhZG93KDAgMCA0cHggcmdiYSgyNDMsMjEwLDEyMiwuNTUpKX0KI3BpblBvcHtwb3NpdGlvbjpmaXhlZDt6LWluZGV4OjcwO3dpZHRoOjI0MHB4O2JhY2tncm91bmQ6dmFyKC0tY2FyZCk7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1zdGFyKTtib3JkZXItcmFkaXVzOjE0cHg7cGFkZGluZzoxMHB4O2JveC1zaGFkb3c6MCA4cHggMjhweCAjMDAwNH0KI3BpblBvcCBidXR0b257ZmxleDoxO21hcmdpbjowO3BhZGRpbmc6NnB4O21pbi1oZWlnaHQ6NDBweDtmb250LXNpemU6MXJlbX0KLnBpbmdob3N0e3Bvc2l0aW9uOmZpeGVkO3otaW5kZXg6ODA7cG9pbnRlci1ldmVudHM6bm9uZTtmb250LXNpemU6MnJlbTt0cmFuc2Zvcm06dHJhbnNsYXRlKC01MCUsLTEwMCUpfQouZWRpdG9yLmJpZy5wbGFjaW5ne2xpbmUtaGVpZ2h0OjM7dG91Y2gtYWN0aW9uOm5vbmU7dXNlci1zZWxlY3Q6bm9uZTstd2Via2l0LXVzZXItc2VsZWN0Om5vbmV9Ci5lZGl0b3IuYmlnOmhhcyguZmVhdCl7bGluZS1oZWlnaHQ6M30KLmZlYXR7cG9zaXRpb246cmVsYXRpdmU7ZGlzcGxheTppbmxpbmUtYmxvY2s7bWF4LXdpZHRoOjEwMCU7bWFyZ2luOjAgNHB4O3BhZGRpbmc6MnB4IDEwcHg7Ym9yZGVyOjJweCBkYXNoZWQgIzdDNUNGRjtib3JkZXItcmFkaXVzOjEwcHg7bGluZS1oZWlnaHQ6MS43O2ZvbnQtc2l6ZTouOTVyZW07Zm9udC13ZWlnaHQ6NzAwO3ZlcnRpY2FsLWFsaWduOm1pZGRsZTt3aGl0ZS1zcGFjZTpub3JtYWw7b3ZlcmZsb3ctd3JhcDphbnl3aGVyZTtjdXJzb3I6cG9pbnRlcjt1c2VyLXNlbGVjdDpub25lOy13ZWJraXQtdXNlci1zZWxlY3Q6bm9uZX0KLmZlYXQ6OmJlZm9yZXtjb250ZW50OicnO3dpZHRoOjEuNnJlbTtoZWlnaHQ6MS42cmVtO2JhY2tncm91bmQ6dXJsKCJkYXRhOmltYWdlL3N2Zyt4bWwsJTNDc3ZnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zycgdmlld0JveD0nMCAwIDI0IDI0JyUzRSUzQ2RlZnMlM0UlM0NsaW5lYXJHcmFkaWVudCBpZD0nZycgeDE9JzAnIHkxPScwJyB4Mj0nMCcgeTI9JzEnJTNFJTNDc3RvcCBvZmZzZXQ9JzAnIHN0b3AtY29sb3I9JyUyM0ZGRjNDNCcvJTNFJTNDc3RvcCBvZmZzZXQ9Jy40NScgc3RvcC1jb2xvcj0nJTIzRjNEMjdBJy8lM0UlM0NzdG9wIG9mZnNldD0nMScgc3RvcC1jb2xvcj0nJTIzQzk5NjJFJy8lM0UlM0MvbGluZWFyR3JhZGllbnQlM0UlM0MvZGVmcyUzRSUzQ3BhdGggZD0nTTEyIDEuNUMxMi45IDcuNiAxNi40IDExLjEgMjIuNSAxMkMxNi40IDEyLjkgMTIuOSAxNi40IDEyIDIyLjVDMTEuMSAxNi40IDcuNiAxMi45IDEuNSAxMkM3LjYgMTEuMSAxMS4xIDcuNiAxMiAxLjVaJyBmaWxsPSd1cmwoJTIzZyknIHN0cm9rZT0nJTIzMkIyMzUwJyBzdHJva2Utd2lkdGg9JzEuMycgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCcvJTNFJTNDcGF0aCBkPSdNMTIgNy4yQzEyLjQgMTAuMiAxMy44IDExLjYgMTYuOCAxMkMxMy44IDEyLjQgMTIuNCAxMy44IDEyIDE2LjhDMTEuNiAxMy44IDEwLjIgMTIuNCA3LjIgMTJDMTAuMiAxMS42IDExLjYgMTAuMiAxMiA3LjJaJyBmaWxsPSclMjNGRkZGRkYnIGZpbGwtb3BhY2l0eT0nLjg1Jy8lM0UlM0NwYXRoIGQ9J00xOS41IDMuMkwyMC4xIDQuN0wyMS42IDUuM0wyMC4xIDUuOUwxOS41IDcuNEwxOC45IDUuOUwxNy40IDUuM0wxOC45IDQuN1onIGZpbGw9JyUyM0ZGRjNDNCcgc3Ryb2tlPSclMjMyQjIzNTAnIHN0cm9rZS13aWR0aD0nLjUnLyUzRSUzQy9zdmclM0UiKSBjZW50ZXIvY29udGFpbiBuby1yZXBlYXQ7cG9zaXRpb246YWJzb2x1dGU7Ym90dG9tOmNhbGMoMTAwJSAtIDdweCk7bGVmdDo1MCU7dHJhbnNmb3JtOnRyYW5zbGF0ZVgoLTUwJSk7Zm9udC1zaXplOjEuMDVyZW07bGluZS1oZWlnaHQ6MTt6LWluZGV4OjU7ZmlsdGVyOmRyb3Atc2hhZG93KDAgMnB4IDNweCByZ2JhKDAsMCwwLC42NSkpIGRyb3Atc2hhZG93KDAgMCA0cHggcmdiYSgyNDMsMjEwLDEyMiwuNTUpKX0KLmZlYXQ6OmFmdGVye2NvbnRlbnQ6YXR0cihkYXRhLW5lZWQpfQouZmVhdFtkYXRhLW5lZWQ9IiJdOjphZnRlcntjb250ZW50OifigKYnfQojbGlie2Rpc3BsYXk6ZmxleDtnYXA6OHB4O292ZXJmbG93LXg6YXV0bztwYWRkaW5nOjRweCAwO3Njcm9sbGJhci13aWR0aDpub25lO3dpZHRoOjEwMCV9CiNsaWJCb3h7ZmxleDpub25lO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Ym9yZGVyOjJweCBkYXNoZWQgIzdDNUNGRjtib3JkZXItcmFkaXVzOjk5OXB4O2JhY2tncm91bmQ6dmFyKC0tY2FyZCl9CiNsaWJOZXd7Zm9udDppbmhlcml0O2ZvbnQtd2VpZ2h0OjcwMDt3aWR0aDoxMzBweDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2NvbG9yOnZhcigtLWluayk7Ym9yZGVyOjA7b3V0bGluZTpub25lO3BhZGRpbmc6MDtwYWRkaW5nLWlubGluZS1zdGFydDoxNHB4fQojbGliQm94OmZvY3VzLXdpdGhpbntib3JkZXItc3R5bGU6c29saWR9CiNsaWJBZGR7d2lkdGg6NDRweDttaW4taGVpZ2h0OjQ0cHg7cGFkZGluZzowO2JvcmRlci1yYWRpdXM6NTAlO2JhY2tncm91bmQ6IzdDNUNGRjtjb2xvcjojZmZmfQouc3RyaXB7ZmxleDpub25lO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Ym9yZGVyOjJweCBzb2xpZCAjN0M1Q0ZGO2JvcmRlci1yYWRpdXM6OTk5cHg7YmFja2dyb3VuZDp2YXIoLS1jYXJkKX0KLnN0cmlwIHNwYW57cGFkZGluZzoxMHB4IDRweDtwYWRkaW5nLWlubGluZS1zdGFydDoxNHB4O2ZvbnQtd2VpZ2h0OjcwMDt3aGl0ZS1zcGFjZTpub3dyYXA7dG91Y2gtYWN0aW9uOm5vbmU7Y3Vyc29yOmdyYWI7dXNlci1zZWxlY3Q6bm9uZTstd2Via2l0LXVzZXItc2VsZWN0Om5vbmV9Ci5zdHJpcCBidXR0b257YmFja2dyb3VuZDp0cmFuc3BhcmVudDtjb2xvcjp2YXIoLS1zb2Z0KTtib3JkZXI6MDtwYWRkaW5nOjA7d2lkdGg6MzhweDttaW4taGVpZ2h0OjQ0cHh9CiNsaWJTY3JvbGx7d2lkdGg6MTAwJTtoZWlnaHQ6MzZweDttYXJnaW46MCAwIDhweDthY2NlbnQtY29sb3I6IzdDNUNGRn0KI3JlY3Rze2Rpc3BsYXk6ZmxleDtnYXA6OHB4O292ZXJmbG93LXg6YXV0bzt3aWR0aDoxMDAlO21hcmdpbi1ib3R0b206MTBweDtwYWRkaW5nOjNweH0KI3JlY3RzIGJ1dHRvbntmbGV4Om5vbmU7Zm9udC1zaXplOjFyZW07cGFkZGluZzo4cHggMTRweDttaW4taGVpZ2h0OjQ0cHg7YmFja2dyb3VuZDp0cmFuc3BhcmVudDtjb2xvcjp2YXIoLS1pbmspO2JvcmRlcjoycHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoxMnB4fQojcmVjdHMgYnV0dG9uLm9ue2JhY2tncm91bmQ6dmFyKC0tYnRuKTtjb2xvcjp2YXIoLS1idG4taW5rKTtib3JkZXItY29sb3I6dmFyKC0tYnRuKX0KI3NjZW5le2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47YWxpZ24taXRlbXM6Y2VudGVyO21pbi1oZWlnaHQ6MzMwcHg7anVzdGlmeS1jb250ZW50OmNlbnRlcn0KI3NjZW5lLmdve2FuaW1hdGlvbjpzY0luIC40NXMgZWFzZS1vdXR9CiNzY2VuZSBoMXtmb250LXNpemU6MS44cmVtfQojc2NJY29uLC5oZXJve2ZsZXg6bm9uZTt3aWR0aDoxMzJweDtoZWlnaHQ6MTMycHg7Ym9yZGVyLXJhZGl1czo1MCU7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO2ZvbnQtc2l6ZTo0cmVtO2JhY2tncm91bmQ6dmFyKC0tY2FyZCk7Ym9yZGVyOjNweCBzb2xpZCB2YXIoLS1zdGFyKTtib3gtc2hhZG93OjAgMCAwIDEycHggI0ZGQjgwMDIyO21hcmdpbi1ib3R0b206MzBweH0KI2RvdHN7ZGlzcGxheTpmbGV4O2dhcDo4cHg7bWFyZ2luLWJvdHRvbToyNHB4fQojZG90cyBpe3dpZHRoOjEwcHg7aGVpZ2h0OjEwcHg7Ym9yZGVyLXJhZGl1czo5OXB4O2JhY2tncm91bmQ6dmFyKC0tbGluZSk7dHJhbnNpdGlvbjp3aWR0aCAuM3N9CiNkb3RzIGkub257d2lkdGg6MjhweDtiYWNrZ3JvdW5kOnZhcigtLXN0YXIpfQpAa2V5ZnJhbWVzIHNjSW57ZnJvbXtvcGFjaXR5OjA7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoMThweCl9dG97b3BhY2l0eToxO3RyYW5zZm9ybTpub25lfX0KQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7I3NjZW5lLmdve2FuaW1hdGlvbjpub25lfX0KLmhlcm8gLnN0YXJ7d2lkdGg6NzZweDtoZWlnaHQ6NzZweDttYXJnaW46MH0KLnNjcmVlbi5vbiAuaGVybywuc2NyZWVuLm9uPmgxLC5zY3JlZW4ub24+LmJ1YmJsZXthbmltYXRpb246c2NJbiAuNDVzIGVhc2Utb3V0fQojc01pbmUgLmhlcm8sI3NFYXN5IC5oZXJvLCNzMyAuaGVyb3t3aWR0aDo5MnB4O2hlaWdodDo5MnB4O2ZvbnQtc2l6ZToyLjhyZW07bWFyZ2luLWJvdHRvbToyMnB4fQpAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246cmVkdWNlKXsuc2NyZWVuLm9uIC5oZXJvLC5zY3JlZW4ub24+aDEsLnNjcmVlbi5vbj4uYnViYmxle2FuaW1hdGlvbjpub25lfX0KLm10eHR7cGFkZGluZzo0cHggMDtsaW5lLWhlaWdodDoxLjl9Ci5tbm90ZXtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2JvcmRlcjoycHggc29saWQgdmFyKC0tc3Rhcik7Ym9yZGVyLXJhZGl1czoxMHB4O3BhZGRpbmc6MTBweDttYXJnaW46MCAwIDEwcHg7d2hpdGUtc3BhY2U6cHJlLXdyYXA7bGluZS1oZWlnaHQ6MS45fQoubmVlZHN7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1saW5lKTtib3JkZXItcmFkaXVzOjE0cHg7cGFkZGluZzoxMnB4O21hcmdpbi10b3A6MTZweDtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpfQoubmVlZHNUe2ZvbnQtd2VpZ2h0OjkwMDttYXJnaW4tYm90dG9tOjhweH0KYnV0dG9uLm9uLXBpbntiYWNrZ3JvdW5kOnZhcigtLXN0YXIpO2NvbG9yOiMxQjE3Mzg7Ym9yZGVyLWNvbG9yOnZhcigtLXN0YXIpfQojczZ7anVzdGlmeS1jb250ZW50OmZsZXgtc3RhcnQ7cGFkZGluZy10b3A6MjhweH0KI3NSdW57anVzdGlmeS1jb250ZW50OmZsZXgtc3RhcnQ7cGFkZGluZy10b3A6MjhweH0KI3NSdW4gLmhlcm97d2lkdGg6OTJweDtoZWlnaHQ6OTJweDtmb250LXNpemU6Mi44cmVtO21hcmdpbi1ib3R0b206MThweH0KLnJjYXJke2Rpc3BsYXk6ZmxleDtnYXA6MTJweDthbGlnbi1pdGVtczpjZW50ZXI7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O2JhY2tncm91bmQ6dmFyKC0tY2FyZCk7Y29sb3I6dmFyKC0taW5rKTtib3JkZXI6MnB4IHNvbGlkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MTZweDtwYWRkaW5nOjE4cHggMTRweDttYXJnaW4tYm90dG9tOjEycHg7Zm9udC1zaXplOjEuMXJlbTttaW4taGVpZ2h0OjcycHh9Ci5yY2FyZC5vbntib3JkZXItY29sb3I6dmFyKC0tc3Rhcil9Ci5ybWFya3tmbGV4Om5vbmU7d2lkdGg6MzZweDtoZWlnaHQ6MzZweDtib3JkZXItcmFkaXVzOjUwJTtib3JkZXI6MnB4IHNvbGlkIHZhcigtLWxpbmUpO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtmb250LXdlaWdodDo5MDB9Ci5yY2FyZC5vbiAucm1hcmt7YmFja2dyb3VuZDp2YXIoLS1zdGFyKTtjb2xvcjojMUIxNzM4O2JvcmRlci1jb2xvcjp2YXIoLS1zdGFyKX0KLnJjYXJkIHNtYWxse2Rpc3BsYXk6YmxvY2s7Y29sb3I6dmFyKC0tc29mdCk7Zm9udC1zaXplOi44NXJlbTtmb250LXdlaWdodDo0MDA7bWFyZ2luLXRvcDo0cHh9Ci5mZWF0Om5vdChbZGF0YS1kZXNjPSIiXSl7Ym9yZGVyLXN0eWxlOnNvbGlkfQojc1ZpZXd7anVzdGlmeS1jb250ZW50OmZsZXgtc3RhcnQ7cGFkZGluZy10b3A6MjBweH0KI3ZpZXdCYWNre3Bvc2l0aW9uOnN0aWNreTt0b3A6OHB4O3otaW5kZXg6NTthbGlnbi1zZWxmOmZsZXgtc3RhcnQ7bWFyZ2luOjAgMCAxMnB4O3BhZGRpbmc6OHB4IDE4cHg7bWluLWhlaWdodDo0OHB4O2JhY2tncm91bmQ6dmFyKC0tYmcpO2JveC1zaGFkb3c6MCAwIDAgNnB4IHZhcigtLWJnKX0KI3ZpZXdUaXRsZXt3aWR0aDoxMDAlO3RleHQtYWxpZ246c3RhcnQ7Zm9udC13ZWlnaHQ6OTAwO2ZvbnQtc2l6ZToxLjNyZW07bWFyZ2luLWJvdHRvbToxMHB4fQojdmlld0JvZHl7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O2xpbmUtaGVpZ2h0OjM7Zm9udC1zaXplOjEuMDVyZW19Ci5oaXQsbWFyay5oaXQsbWFyay5zYXZlZC5oaXR7YmFja2dyb3VuZDp2YXIoLS1zdGFyKTtjb2xvcjojMUIxNzM4O2JvcmRlci1yYWRpdXM6NnB4O3BhZGRpbmc6MnB4IDRweDtvdXRsaW5lOjNweCBzb2xpZCAjN0M1Q0ZGO291dGxpbmUtb2Zmc2V0OjJweDthbmltYXRpb246aGl0cCAxLjFzIGVhc2UtaW4tb3V0IDR9CkBrZXlmcmFtZXMgaGl0cHs1MCV7b3V0bGluZS1jb2xvcjp0cmFuc3BhcmVudH19CkBtZWRpYSAocHJlZmVycy1yZWR1Y2VkLW1vdGlvbjpyZWR1Y2Upey5oaXR7YW5pbWF0aW9uOm5vbmV9fQoucnJvd3tkaXNwbGF5OmZsZXg7Z2FwOjhweDthbGlnbi1pdGVtczpjZW50ZXI7bWFyZ2luLWJvdHRvbToxMnB4fQoucnJvdyAucmNhcmR7bWFyZ2luOjA7ZmxleDoxO3dpZHRoOmF1dG99Ci5ycm93IC5pY29uYnRue2ZsZXg6bm9uZTtmb250LXNpemU6MS40cmVtfQojc1RoUGljaywjc1RoTmVlZCwjc1RoQXBwcywjc1Roe2p1c3RpZnktY29udGVudDpmbGV4LXN0YXJ0O3BhZGRpbmctdG9wOjI4cHh9CiNzVGhQaWNrIC5oZXJvLCNzVGhOZWVkIC5oZXJvLCNzVGhBcHBzIC5oZXJvLCNzVGggLmhlcm97d2lkdGg6OTJweDtoZWlnaHQ6OTJweDtmb250LXNpemU6Mi44cmVtO21hcmdpbi1ib3R0b206MThweH0KI3NUaFBpY2sgcCwjc1RoQXBwcyBwe21heC13aWR0aDpub25lO21hcmdpbi1ib3R0b206MThweH0KI3RoVGV4dHt3aGl0ZS1zcGFjZTpwcmUtbGluZTttYXgtd2lkdGg6bm9uZTttYXJnaW4tYm90dG9tOjE4cHh9CiN0aEFwcHN7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMWZyO2dhcDoxMnB4O3dpZHRoOjEwMCU7bWFyZ2luLWJvdHRvbToxMnB4fQouYXBwdGlsZXtkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTJweDtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2NvbG9yOnZhcigtLWluayk7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1saW5lKTtib3JkZXItcmFkaXVzOjE2cHg7cGFkZGluZzoxOHB4IDhweDttaW4taGVpZ2h0OjEyMHB4O2ZvbnQtc2l6ZToxLjA1cmVtfQouYXBwdGlsZS5vbntib3JkZXItY29sb3I6dmFyKC0tc3Rhcil9Ci5hcHB0aWxlIC5ybWFya3tib3JkZXItcmFkaXVzOjhweH0KLmFwcHRpbGUub24gLnJtYXJre2JhY2tncm91bmQ6dmFyKC0tc3Rhcik7Y29sb3I6IzFCMTczODtib3JkZXItY29sb3I6dmFyKC0tc3Rhcil9CiN0aFByb21wdHttYXJnaW46MDt3aWR0aDoxMDAlO3RleHQtYWxpZ246bGVmdDtkaXJlY3Rpb246bHRyO3doaXRlLXNwYWNlOnByZS13cmFwO292ZXJmbG93LXdyYXA6YW55d2hlcmU7Zm9udDouODVyZW0vMS42IHVpLW1vbm9zcGFjZSxNZW5sbyxDb25zb2xhcyxtb25vc3BhY2U7YmFja2dyb3VuZDp2YXIoLS1jYXJkKTtjb2xvcjp2YXIoLS1pbmspO2JvcmRlcjoycHggc29saWQgdmFyKC0tc3Rhcik7Ym9yZGVyLXJhZGl1czoxNnB4O3BhZGRpbmc6MTRweDttYXgtaGVpZ2h0OjQydmg7b3ZlcmZsb3c6YXV0bzt1c2VyLXNlbGVjdDp0ZXh0Oy13ZWJraXQtdXNlci1zZWxlY3Q6dGV4dH0KI3RoQ29weXttYXJnaW46MTJweCAwIDE4cHh9CgovKiA9PT09PSBUZXl2YXQgdGhlbWU6INmI2KfYrNmH2Kkg2KjYt9in2KjYuSDYo9mE2LnYp9ioINin2YTYo9mD2LTZhiDZiNin2YTZgdin2YbYqtin2LLZitinID09PT09ICovCjpyb290OnJvb3Q6cm9vdHstLWJnOiMxNzFiMmE7LS1jYXJkOiMzMjNhNTA7LS1pbms6I0VDRTVEODstLXNvZnQ6I0I5QjZDNjstLWxpbmU6cmdiYSgyMjcsMjAxLDE0MywuMzgpOy0tc3RhcjojRTNDOThGOy0tYnRuOiNFQ0U1RDg7LS1idG4taW5rOiMzQjQyNTU7Y29sb3Itc2NoZW1lOmRhcmt9Cmh0bWx7c2Nyb2xsYmFyLWNvbG9yOiM4YTdhNTYgdHJhbnNwYXJlbnR9Cjo6c2VsZWN0aW9ue2JhY2tncm91bmQ6I0UzQzk4Rjtjb2xvcjojMWIxZjJlfQpib2R5e2JhY2tncm91bmQ6cmFkaWFsLWdyYWRpZW50KDkwMHB4IDUyMHB4IGF0IDUwJSAtOCUscmdiYSgxMzIsMTE4LDIwNSwuMzgpLHRyYW5zcGFyZW50IDY1JSkscmFkaWFsLWdyYWRpZW50KDcwMHB4IDQ4MHB4IGF0IDEwMCUgMTAwJSxyZ2JhKDcwLDEyMCwxNjAsLjI4KSx0cmFuc3BhcmVudCA2MCUpLGxpbmVhci1ncmFkaWVudCgxODBkZWcsIzI2MmQ0NSwjMTcxYjJhIDc1JSk7YmFja2dyb3VuZC1hdHRhY2htZW50OmZpeGVkfQpib2R5OjpiZWZvcmV7Y29udGVudDonJztwb3NpdGlvbjpmaXhlZDtpbnNldDowO3otaW5kZXg6LTE7cG9pbnRlci1ldmVudHM6bm9uZTtvcGFjaXR5Oi43O2FuaW1hdGlvbjp0d2sgN3MgZWFzZS1pbi1vdXQgaW5maW5pdGUgYWx0ZXJuYXRlOwpiYWNrZ3JvdW5kLWltYWdlOnJhZGlhbC1ncmFkaWVudCgxLjVweCAxLjVweCBhdCAyMHB4IDMwcHgsI2ZmZix0cmFuc3BhcmVudCkscmFkaWFsLWdyYWRpZW50KDFweCAxcHggYXQgOTBweCAxMjBweCwjZmZmOSx0cmFuc3BhcmVudCkscmFkaWFsLWdyYWRpZW50KDEuNXB4IDEuNXB4IGF0IDE2MHB4IDYwcHgsI2ZmZTZhOCx0cmFuc3BhcmVudCkscmFkaWFsLWdyYWRpZW50KDFweCAxcHggYXQgMjMwcHggMjAwcHgsI2ZmZjgsdHJhbnNwYXJlbnQpLHJhZGlhbC1ncmFkaWVudCgxcHggMXB4IGF0IDYwcHggMjQwcHgsI2ZmZjcsdHJhbnNwYXJlbnQpLHJhZGlhbC1ncmFkaWVudCgxLjVweCAxLjVweCBhdCAyODBweCAxMDBweCwjZmZmLHRyYW5zcGFyZW50KTtiYWNrZ3JvdW5kLXNpemU6MzAwcHggMjgwcHh9CkBrZXlmcmFtZXMgdHdre2Zyb217b3BhY2l0eTouNDV9dG97b3BhY2l0eTouODV9fQpib2R5OjphZnRlcntjb250ZW50OicnO3Bvc2l0aW9uOmZpeGVkO2luc2V0OjEwcHg7ei1pbmRleDo1O3BvaW50ZXItZXZlbnRzOm5vbmU7Ym9yZGVyOjFweCBzb2xpZCByZ2JhKDIyNywyMDEsMTQzLC4yKTsKYmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoI0UzQzk4RiwjRTNDOThGKSAwIDAvMjRweCAycHggbm8tcmVwZWF0LGxpbmVhci1ncmFkaWVudCgjRTNDOThGLCNFM0M5OEYpIDAgMC8ycHggMjRweCBuby1yZXBlYXQsbGluZWFyLWdyYWRpZW50KCNFM0M5OEYsI0UzQzk4RikgMTAwJSAwLzI0cHggMnB4IG5vLXJlcGVhdCxsaW5lYXItZ3JhZGllbnQoI0UzQzk4RiwjRTNDOThGKSAxMDAlIDAvMnB4IDI0cHggbm8tcmVwZWF0LGxpbmVhci1ncmFkaWVudCgjRTNDOThGLCNFM0M5OEYpIDAgMTAwJS8yNHB4IDJweCBuby1yZXBlYXQsbGluZWFyLWdyYWRpZW50KCNFM0M5OEYsI0UzQzk4RikgMCAxMDAlLzJweCAyNHB4IG5vLXJlcGVhdCxsaW5lYXItZ3JhZGllbnQoI0UzQzk4RiwjRTNDOThGKSAxMDAlIDEwMCUvMjRweCAycHggbm8tcmVwZWF0LGxpbmVhci1ncmFkaWVudCgjRTNDOThGLCNFM0M5OEYpIDEwMCUgMTAwJS8ycHggMjRweCBuby1yZXBlYXR9CmgxLC5uZWVkc1QsI3ZpZXdUaXRsZXtmb250LWZhbWlseTonUmVlbSBLdWZpJywnVGFqYXdhbCcsc2Fucy1zZXJpZjtmb250LXdlaWdodDo3MDA7Y29sb3I6I0Y0RURERDt0ZXh0LXNoYWRvdzowIDJweCAwICMwMDA3LDAgMCAyNnB4IHJnYmEoMjI3LDIwMSwxNDMsLjMpfQpoMTo6YWZ0ZXJ7Y29udGVudDon4peGJztkaXNwbGF5OmJsb2NrO3dpZHRoOm1pbigyNDBweCw3MCUpO21hcmdpbjoxMnB4IGF1dG8gMDtmb250LXNpemU6LjdyZW07bGluZS1oZWlnaHQ6MTt0ZXh0LWFsaWduOmNlbnRlcjtjb2xvcjp2YXIoLS1zdGFyKTt0ZXh0LXNoYWRvdzpub25lO2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDkwZGVnLHRyYW5zcGFyZW50LHZhcigtLXN0YXIpIDQwJSx0cmFuc3BhcmVudCA0MSUsdHJhbnNwYXJlbnQgNTklLHZhcigtLXN0YXIpIDYwJSx0cmFuc3BhcmVudCkgY2VudGVyLzEwMCUgMXB4IG5vLXJlcGVhdH0KLyog2KfZhNij2LLYsdin2LE6INiy2LEg2YPYsdmK2YXZiiDYqNil2LfYp9ixINiw2YfYqNmKICovCmJ1dHRvbntib3JkZXItcmFkaXVzOjk5OXB4O2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZywjRjVFRkUzLCNEREQzQkUpO2JveC1zaGFkb3c6aW5zZXQgMCAwIDAgMnB4IHJnYmEoMjU1LDI1NSwyNTUsLjQ1KSwwIDAgMCAycHggIzJhMzA0MiwwIDAgMCAzcHggcmdiYSgyMjcsMjAxLDE0MywuNyksMCA4cHggMThweCByZ2JhKDAsMCwwLC40KTt0cmFuc2l0aW9uOnRyYW5zZm9ybSAuMTJzLGZpbHRlciAuMTVzLGJveC1zaGFkb3cgLjE1c30KQG1lZGlhIChob3Zlcjpob3Zlcil7YnV0dG9uOm5vdCg6ZGlzYWJsZWQpOmhvdmVye2ZpbHRlcjpicmlnaHRuZXNzKDEuMDcpfX0KYnV0dG9uOm5vdCg6ZGlzYWJsZWQpOmFjdGl2ZXt0cmFuc2Zvcm06c2NhbGUoLjk2KX0KYnV0dG9uLmdob3N0LC50YWIsLmNoaXAsLnBpY2ssLnJjYXJkLC5hcHB0aWxlLCNyZWN0cyBidXR0b24sLnN0cmlwIGJ1dHRvbiwucm17Ym94LXNoYWRvdzpub25lfQpidXR0b24uZ2hvc3R7YmFja2dyb3VuZDpyZ2JhKDIzLDI3LDQyLC4zNSk7Y29sb3I6dmFyKC0taW5rKTtib3JkZXI6MXB4IHNvbGlkIHJnYmEoMjI3LDIwMSwxNDMsLjUpfQpAbWVkaWEgKGhvdmVyOmhvdmVyKXtidXR0b24uZ2hvc3Q6aG92ZXJ7YmFja2dyb3VuZDpyZ2JhKDIyNywyMDEsMTQzLC4xNCl9fQoudGFiLCNyZWN0cyBidXR0b257YmFja2dyb3VuZDpyZ2JhKDIzLDI3LDQyLC4zNSk7Ym9yZGVyOjFweCBzb2xpZCByZ2JhKDIyNywyMDEsMTQzLC40NSk7Ym9yZGVyLXJhZGl1czoxMHB4fQoudGFiLm9uLCNyZWN0cyBidXR0b24ub257YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCNGNUVGRTMsI0RERDNCRSk7Ym9yZGVyLWNvbG9yOiNmZmYzZDA7Ym94LXNoYWRvdzowIDAgMThweCByZ2JhKDIyNywyMDEsMTQzLC4zNSl9Ci5jaGlwLC5waWNre2JhY2tncm91bmQ6cmdiYSgyMywyNyw0MiwuMzUpO2JvcmRlcjoxcHggc29saWQgcmdiYSgyMjcsMjAxLDE0MywuNDUpfQouY2hpcC5vbiwuaWRlYS5iZXN0IC5waWNre2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZywjRjBEREE4LCNEM0JDOEUpO2NvbG9yOiMyYTI0MTg7Ym9yZGVyLWNvbG9yOiNmZmYzZDB9Ci8qINin2YTZhNmI2K3Yp9iqOiDYpdi32KfYsSDZhdiy2K/ZiNisINmF2KvZhCDZhtmI2KfZgdiwINin2YTZhNi52KjYqSAqLwouYnViYmxlLC5pZGVhLCNjaG9zZW4sLnJjYXJkLC5hcHB0aWxlLC5uZWVkcywubW5vdGUsI3RoUHJvbXB0LCNwaW5Qb3B7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLHJnYmEoNjAsNjksOTQsLjk2KSxyZ2JhKDQyLDQ4LDY3LC45NikpO2JvcmRlcjoxcHggc29saWQgcmdiYSgyMjcsMjAxLDE0MywuNDUpO2JvcmRlci1yYWRpdXM6MTBweDtib3gtc2hhZG93Omluc2V0IDAgMCAwIDNweCByZ2JhKDE3LDIwLDMyLC41NSksaW5zZXQgMCAwIDAgNHB4IHJnYmEoMjI3LDIwMSwxNDMsLjIpLDAgMTBweCAyNnB4IHJnYmEoMCwwLDAsLjM1KX0KLmlkZWEuYmVzdCwjY2hvc2Vue2JvcmRlci1jb2xvcjp2YXIoLS1zdGFyKTtib3gtc2hhZG93Omluc2V0IDAgMCAwIDNweCByZ2JhKDE3LDIwLDMyLC41NSksaW5zZXQgMCAwIDAgNHB4IHJnYmEoMjI3LDIwMSwxNDMsLjM1KSwwIDAgMjRweCByZ2JhKDIyNywyMDEsMTQzLC4xOCksMCAxMHB4IDI2cHggcmdiYSgwLDAsMCwuMzUpfQoucmNhcmQub24sLmFwcHRpbGUub257YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCNGNUVGRTMsI0RERDNCRSk7Y29sb3I6IzNCNDI1NTtib3JkZXItY29sb3I6I2ZmZjNkMDtib3gtc2hhZG93Omluc2V0IDAgMCAwIDNweCByZ2JhKDU5LDY2LDg1LC4xMiksMCAwIDAgMXB4IHJnYmEoMjI3LDIwMSwxNDMsLjg1KSwwIDAgMjRweCByZ2JhKDIyNywyMDEsMTQzLC40KX0KLnJjYXJkLm9uIHNtYWxse2NvbG9yOiM2YTZlN2R9Ci5ybWFya3tib3JkZXI6MXB4IHNvbGlkIHJnYmEoMjI3LDIwMSwxNDMsLjYpfQouZmllbGQsLmJveHtiYWNrZ3JvdW5kOnJnYmEoMTQsMTcsMjgsLjUpO2JvcmRlcjoxcHggc29saWQgcmdiYSgyMjcsMjAxLDE0MywuMzUpO2JvcmRlci1yYWRpdXM6OHB4fQouZmllbGQ6Zm9jdXMsLmJveDpmb2N1cy13aXRoaW57b3V0bGluZTpub25lO2JvcmRlci1jb2xvcjp2YXIoLS1zdGFyKTtib3gtc2hhZG93OjAgMCAwIDNweCByZ2JhKDIyNywyMDEsMTQzLC4xOCl9Ci8qINin2YTYo9mK2YLZiNmG2Kkg2KfZhNmF2LHZg9iy2YrYqTog2K7YqtmFINiw2YfYqNmKINio2K3ZhNmC2Kkg2K/ZiNmR2KfYsdipICovCiNzY0ljb24sLmhlcm97cG9zaXRpb246cmVsYXRpdmU7YmFja2dyb3VuZDpyYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDUwJSAzMCUsIzQ3NTE3YSwjMjAyNjM5IDcyJSk7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1zdGFyKTtib3gtc2hhZG93OjAgMCAwIDVweCAjMTcxYjJhLDAgMCAwIDZweCByZ2JhKDIyNywyMDEsMTQzLC42KSwwIDAgNDRweCByZ2JhKDIyNywyMDEsMTQzLC4yOCksaW5zZXQgMCAwIDIycHggcmdiYSgwLDAsMCwuNDUpfQojc2NJY29uOjphZnRlciwuaGVybzo6YWZ0ZXJ7Y29udGVudDonJztwb3NpdGlvbjphYnNvbHV0ZTtpbnNldDotMTdweDtib3JkZXI6MXB4IGRhc2hlZCByZ2JhKDIyNywyMDEsMTQzLC41NSk7Ym9yZGVyLXJhZGl1czo1MCU7YW5pbWF0aW9uOnNwaW5SIDQ4cyBsaW5lYXIgaW5maW5pdGU7cG9pbnRlci1ldmVudHM6bm9uZX0KQGtleWZyYW1lcyBzcGluUnt0b3t0cmFuc2Zvcm06cm90YXRlKDM2MGRlZyl9fQouc3RhcntmaWx0ZXI6ZHJvcC1zaGFkb3coMCAwIDE0cHggcmdiYSgyMjcsMjAxLDE0MywuNzUpKX0KLyog2YbZgtin2Lcg2KfZhNiq2YLYr9mFOiDZhdi52YrZhtin2KogKi8KI2RvdHN7Z2FwOjE0cHh9CiNkb3RzIGl7d2lkdGg6OXB4O2hlaWdodDo5cHg7Ym9yZGVyLXJhZGl1czoxcHg7dHJhbnNmb3JtOnJvdGF0ZSg0NWRlZyk7YmFja2dyb3VuZDpyZ2JhKDIyNywyMDEsMTQzLC4yNSk7dHJhbnNpdGlvbjpiYWNrZ3JvdW5kIC4zcyxib3gtc2hhZG93IC4zc30KI2RvdHMgaS5vbnt3aWR0aDo5cHg7YmFja2dyb3VuZDp2YXIoLS1zdGFyKTtib3gtc2hhZG93OjAgMCAxMHB4IHZhcigtLXN0YXIpfQpAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246cmVkdWNlKXtib2R5OjpiZWZvcmUsI3NjSWNvbjo6YWZ0ZXIsLmhlcm86OmFmdGVye2FuaW1hdGlvbjpub25lfX0KI3NuZEJ0bntwb3NpdGlvbjpmaXhlZDtib3R0b206Y2FsYygyMnB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20sMHB4KSk7aW5zZXQtaW5saW5lLWVuZDoyMnB4O3otaW5kZXg6OTA7d2lkdGg6NDRweDtoZWlnaHQ6NDRweDttaW4taGVpZ2h0OjQ0cHg7cGFkZGluZzowO2ZvbnQtc2l6ZToxLjE1cmVtO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtiYWNrZ3JvdW5kOnJnYmEoMjMsMjcsNDIsLjc1KTtjb2xvcjp2YXIoLS1pbmspO2JveC1zaGFkb3c6MCAwIDAgMXB4IHJnYmEoMjI3LDIwMSwxNDMsLjYpLDAgNnB4IDE0cHggcmdiYSgwLDAsMCwuNCl9Ci5pY3tkaXNwbGF5OmlubGluZS1ibG9jazt3aWR0aDoxLjFlbTtoZWlnaHQ6MS4xZW07dmVydGljYWwtYWxpZ246LS4yZW07ZmxleDpub25lfQouaWMtZ29sZHtjb2xvcjp2YXIoLS1zdGFyKX0KLnJjYXJkLm9uIC5pYy1nb2xkLC5hcHB0aWxlLm9uIC5pYy1nb2xke2NvbG9yOiM5YTdiMmZ9Ci5oZXJvIC5pYywjc2NJY29uIC5pY3t3aWR0aDouNmVtO2hlaWdodDouNmVtO3ZlcnRpY2FsLWFsaWduOmJhc2VsaW5lO3N0cm9rZS13aWR0aDoxLjQ7Y29sb3I6dmFyKC0tc3Rhcik7ZmlsdGVyOmRyb3Atc2hhZG93KDAgMCAxMHB4IHJnYmEoMjI3LDIwMSwxNDMsLjU1KSl9Ci5hcHB0aWxlPmRpdntkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6OHB4fQouYXBwdGlsZT5kaXYgLmlje3dpZHRoOjJyZW07aGVpZ2h0OjJyZW07c3Ryb2tlLXdpZHRoOjEuNX0KLmFwcHRpbGUub24+ZGl2IC5pY3tjb2xvcjojNmI1YTJjfQoucGluZ2hvc3R7Y29sb3I6dmFyKC0tc3Rhcik7ZmlsdGVyOmRyb3Atc2hhZG93KDAgNHB4IDhweCByZ2JhKDAsMCwwLC41KSl9CiNpbmZvU2hlZXR7ZGlzcGxheTpub25lO3Bvc2l0aW9uOmZpeGVkO2luc2V0OjA7ei1pbmRleDoxMDA7YWxpZ24taXRlbXM6ZmxleC1lbmQ7anVzdGlmeS1jb250ZW50OmNlbnRlcjtiYWNrZ3JvdW5kOiMwMDA4fQojaW5mb1NoZWV0Lm9wZW57ZGlzcGxheTpmbGV4fQojaW5mb1NoZWV0IC5zaGVldHt3aWR0aDoxMDAlO21heC13aWR0aDo1MjBweDttYXgtaGVpZ2h0Ojg1dmg7b3ZlcmZsb3cteTphdXRvO2JhY2tncm91bmQ6dmFyKC0tY2FyZCk7Y29sb3I6dmFyKC0taW5rKTtib3JkZXItdG9wOjNweCBzb2xpZCB2YXIoLS1zdGFyKTtib3JkZXItcmFkaXVzOjIwcHggMjBweCAwIDA7cGFkZGluZzoyMHB4IDIwcHggY2FsYygyMHB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20sMHB4KSk7dGV4dC1hbGlnbjpzdGFydDthbmltYXRpb246c2NJbiAuM3MgZWFzZS1vdXR9CiNpbmZvU2hlZXQgaDJ7bWFyZ2luOjAgMCAxNHB4O2ZvbnQtc2l6ZToxLjZyZW07Zm9udC13ZWlnaHQ6OTAwfQojaW5mb1NoZWV0IC5sYmx7Zm9udC13ZWlnaHQ6OTAwO2NvbG9yOnZhcigtLXNvZnQpO2ZvbnQtc2l6ZTouOTVyZW07bWFyZ2luLWJvdHRvbTo0cHh9CiNpbmZvU2hlZXQgcHttYXgtd2lkdGg6bm9uZTtjb2xvcjp2YXIoLS1pbmspO2ZvbnQtc2l6ZToxLjA1cmVtO2xpbmUtaGVpZ2h0OjEuOTttYXJnaW46MCAwIDE0cHh9CiNpbmZvU2hlZXQgLnNvbHtiYWNrZ3JvdW5kOnZhcigtLWJnKTtib3JkZXI6MnB4IHNvbGlkIHZhcigtLXN0YXIpO2JvcmRlci1yYWRpdXM6MTJweDtwYWRkaW5nOjEycHg7bWFyZ2luLWJvdHRvbToxNnB4fQojaW5mb1NoZWV0IC5zb2wgcHttYXJnaW46MH0KI2luZm9BY3Rze2Rpc3BsYXk6ZmxleDtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwfQojaW5mb0FjdHMgYnV0dG9ue21hcmdpbjowO3BhZGRpbmc6MTRweCAyMnB4O21pbi1oZWlnaHQ6NDhweDtmb250LXNpemU6MS4wNXJlbX0KQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7I2luZm9TaGVldCAuc2hlZXR7YW5pbWF0aW9uOm5vbmV9fQoucGluOjpiZWZvcmV7bGVmdDpjYWxjKHZhcigtLXcsMHB4KS8yIC0gLjg1cmVtKX0KYnV0dG9uLmdob3N0Lm9uLXBpbntiYWNrZ3JvdW5kOnZhcigtLXN0YXIpO2NvbG9yOiMxQjE3Mzg7Ym9yZGVyLWNvbG9yOnZhcigtLXN0YXIpfQoudG17ZGlzcGxheTppbmxpbmUtYmxvY2s7bWFyZ2luOjAgNHB4O3BhZGRpbmc6MXB4IDEwcHg7Ym9yZGVyOjJweCBzb2xpZCAjN0M1Q0ZGO2JvcmRlci1yYWRpdXM6OTk5cHg7Zm9udC1zaXplOi44NXJlbTtmb250LXdlaWdodDo3MDA7dmVydGljYWwtYWxpZ246bWlkZGxlO2xpbmUtaGVpZ2h0OjEuNztjdXJzb3I6cG9pbnRlcjt1c2VyLXNlbGVjdDpub25lOy13ZWJraXQtdXNlci1zZWxlY3Q6bm9uZTtjb2xvcjp2YXIoLS1pbmspfQoudG06OmFmdGVye2NvbnRlbnQ6YXR0cihkYXRhLWxibCl9Ci50bVtkYXRhLWxibD0iIl06OmFmdGVye2NvbnRlbnQ6J+KPsSDigKYnfQouZWRpdG9yLmJpZzpoYXMoLnRtKXtsaW5lLWhlaWdodDozfQojc2NCb3h7d2lkdGg6MTAwJTttYXJnaW4tdG9wOjIwcHg7dGV4dC1hbGlnbjpzdGFydH0KI3NjQm94IHN1bW1hcnl7Y3Vyc29yOnBvaW50ZXI7bGlzdC1zdHlsZTpub25lO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEwcHg7cGFkZGluZzoxMnB4IDE2cHg7Zm9udC1mYW1pbHk6J1JlZW0gS3VmaScsJ1RhamF3YWwnLHNhbnMtc2VyaWY7Zm9udC13ZWlnaHQ6NzAwO2ZvbnQtc2l6ZToxLjFyZW07Y29sb3I6I0Y0RURERDtib3JkZXItcmFkaXVzOjhweDtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxODBkZWcscmdiYSg2MCw2OSw5NCwuOTYpLHJnYmEoNDIsNDgsNjcsLjk2KSk7Ym9yZGVyOjFweCBzb2xpZCByZ2JhKDIyNywyMDEsMTQzLC40NSk7Ym94LXNoYWRvdzppbnNldCAwIDAgMCAzcHggcmdiYSgxNywyMCwzMiwuNTUpLGluc2V0IDAgMCAwIDRweCByZ2JhKDIyNywyMDEsMTQzLC4yKSwwIDhweCAyMHB4IHJnYmEoMCwwLDAsLjM1KX0KI3NjQm94IHN1bW1hcnk6Oi13ZWJraXQtZGV0YWlscy1tYXJrZXJ7ZGlzcGxheTpub25lfQojc2NCb3ggc3VtbWFyeTo6YmVmb3JlLCNzY0JveCBzdW1tYXJ5OjphZnRlcntjb250ZW50Oifil4YnO2ZvbnQtc2l6ZTouNnJlbTtjb2xvcjp2YXIoLS1zdGFyKX0KI3NjQm94IHN1bW1hcnk6OmFmdGVye21hcmdpbi1pbmxpbmUtc3RhcnQ6YXV0b30KI3NjQm94W29wZW5dIHN1bW1hcnl7Ym9yZGVyLWNvbG9yOnZhcigtLXN0YXIpO2JveC1zaGFkb3c6aW5zZXQgMCAwIDAgM3B4IHJnYmEoMTcsMjAsMzIsLjU1KSxpbnNldCAwIDAgMCA0cHggcmdiYSgyMjcsMjAxLDE0MywuMzUpLDAgMCAyMnB4IHJnYmEoMjI3LDIwMSwxNDMsLjIpfQojc2NCb3g+Kjpub3Qoc3VtbWFyeSl7bWFyZ2luLXRvcDoxMHB4fQojc2NCb3ggLmhpbnR7bWFyZ2luLWJvdHRvbTowfQojc2NCb3ggI3NjQWRke3dpZHRoOjEwMCU7bWluLWhlaWdodDo0OHB4fQouc2NiYXJ7cG9zaXRpb246cmVsYXRpdmU7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTBweDtwYWRkaW5nOjhweCAxMHB4O3BhZGRpbmctaW5saW5lLXN0YXJ0OjM0cHg7Ym9yZGVyLXJhZGl1czo4cHg7Y29sb3I6I0VDRTVEODtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxODBkZWcscmdiYSg2MCw2OSw5NCwuOTYpLHJnYmEoNDIsNDgsNjcsLjk2KSk7Ym9yZGVyOjFweCBzb2xpZCByZ2JhKDIyNywyMDEsMTQzLC42KTtib3gtc2hhZG93Omluc2V0IDAgMCAwIDNweCByZ2JhKDE3LDIwLDMyLC41NSksaW5zZXQgMCAwIDAgNHB4IHJnYmEoMjI3LDIwMSwxNDMsLjI4KSwwIDhweCAxOHB4IHJnYmEoMCwwLDAsLjM1KX0KLnNjYmFyOjpiZWZvcmV7Y29udGVudDon4peGJztwb3NpdGlvbjphYnNvbHV0ZTtpbnNldC1pbmxpbmUtc3RhcnQ6MTNweDt0b3A6NTAlO3RyYW5zZm9ybTp0cmFuc2xhdGVZKC01MCUpO2ZvbnQtc2l6ZTouOHJlbTtjb2xvcjp2YXIoLS1zdGFyKTt0ZXh0LXNoYWRvdzowIDAgOHB4IHJnYmEoMjI3LDIwMSwxNDMsLjcpfQouc2NiYXIgLnR7ZmxleDoxO2ZvbnQtd2VpZ2h0OjcwMDtvdmVyZmxvdy13cmFwOmFueXdoZXJlfQouc2NiYXIgYiwuc2MgYntmb250LWZhbWlseTonUmVlbSBLdWZpJywnVGFqYXdhbCcsc2Fucy1zZXJpZjtjb2xvcjojRTNDOThGO3RleHQtc2hhZG93OjAgMCAxMHB4IHJnYmEoMjI3LDIwMSwxNDMsLjM1KX0KLnNjYmFyIGJ1dHRvbntmbGV4Om5vbmU7d2lkdGg6MzhweDttaW4taGVpZ2h0OjM4cHg7cGFkZGluZzowO2ZvbnQtc2l6ZToxcmVtO2NvbG9yOiMzQjQyNTU7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCNGNUVGRTMsI0RERDNCRSk7Ym94LXNoYWRvdzowIDAgMCAxcHggcmdiYSgyMjcsMjAxLDE0MywuNyl9Ci5zY3tkaXNwbGF5OmlubGluZS1ibG9jazttYXJnaW46MCA0cHg7cGFkZGluZzoxcHggMTJweDtib3JkZXItcmFkaXVzOjZweDtjb2xvcjojRUNFNUQ4O2ZvbnQtc2l6ZTouOTVyZW07Zm9udC13ZWlnaHQ6NzAwO2xpbmUtaGVpZ2h0OjEuNzt2ZXJ0aWNhbC1hbGlnbjptaWRkbGU7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCMzYzQ1NWUsIzJhMzA0Myk7Ym9yZGVyOjFweCBzb2xpZCAjRTNDOThGO2JveC1zaGFkb3c6aW5zZXQgMCAwIDAgMnB4IHJnYmEoMTcsMjAsMzIsLjU1KSwwIDAgMTBweCByZ2JhKDIyNywyMDEsMTQzLC4yNSl9Ci5zYzo6YmVmb3JlLC5zYzo6YWZ0ZXJ7Y29udGVudDon4peGJztmb250LXNpemU6LjU1cmVtO2NvbG9yOnZhcigtLXN0YXIpO3ZlcnRpY2FsLWFsaWduOm1pZGRsZX0KLnNjOjpiZWZvcmV7bWFyZ2luLWlubGluZS1lbmQ6N3B4fQouc2M6OmFmdGVye21hcmdpbi1pbmxpbmUtc3RhcnQ6N3B4fQoKLyogPT09PT0g2LTYsdmK2Lcg2KfZhNin2K7Yqti12KfYsdin2Ko6INij2LTZg9in2YQg2YjYo9mE2YjYp9mGINio2LfYp9io2Lkg2KrZitmB2KfYqiA9PT09PSAqLwouc2MsLnNjYiwuc2NiYXJ7LS1hYzojRTNDOThGfQouYy0xey0tYWM6I0UzQzk4Rn0uYy0yey0tYWM6IzZGRDNGRn0uYy0zey0tYWM6I0ZGOEE2Qn0uYy00ey0tYWM6I0M3OUJGRn0uYy01ey0tYWM6IzlCRTM4QX0uYy02ey0tYWM6IzhGRjBFMH0KLnNoLWF7LS1vOifil4YnfQouc2gtYnstLW86J+Kcpic7LS1yZDo5OTlweDstLXBkOjE4cHh9Ci5zaC1jey0tbzon4p2WJzstLXJkOjNweCAxOHB4IDNweCAxOHB4fQouc2gtZHstLW86J+KXiCc7LS1yZDowcHh9Ci5zaC1ley0tbzon4pynJzstLXJkOjE2cHh9Ci5zaC1mey0tbzon4pa4JzstLXJkOjZweDstLXNrOi0xMGRlZ30KLnNje2JvcmRlci1jb2xvcjp2YXIoLS1hYyk7Ym9yZGVyLXJhZGl1czp2YXIoLS1yZCw2cHgpO3BhZGRpbmctaW5saW5lOnZhcigtLXBkLDEycHgpO3RyYW5zZm9ybTpza2V3WCh2YXIoLS1zaywwZGVnKSk7Ym94LXNoYWRvdzppbnNldCAwIDAgMCAycHggcmdiYSgxNywyMCwzMiwuNTUpLDAgMCAxMHB4IGNvbG9yLW1peChpbiBzcmdiLHZhcigtLWFjKSAzMiUsdHJhbnNwYXJlbnQpfQouc2M6OmJlZm9yZSwuc2M6OmFmdGVye2NvbnRlbnQ6dmFyKC0tbywn4peGJyk7Y29sb3I6dmFyKC0tYWMpfQouc2MgYiwuc2NiYXIgYiwuc2NiIGJ7Y29sb3I6dmFyKC0tYWMpfQouc2gtZC5zYywuc2gtZC5zY2J7b3V0bGluZToxcHggc29saWQgY29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tYWMpIDU1JSx0cmFuc3BhcmVudCk7b3V0bGluZS1vZmZzZXQ6MnB4fQouc2gtZS5zYywuc2gtZS5zY2J7Ym9yZGVyLXN0eWxlOmRhc2hlZH0KLnNjYmFye2JvcmRlci1jb2xvcjp2YXIoLS1hYyl9Ci5zY2Jhcjo6YmVmb3Jle2NvbnRlbnQ6dmFyKC0tbywn4peGJyk7Y29sb3I6dmFyKC0tYWMpfQojc2NCYXJXcmFwe3dpZHRoOjEwMCU7bWFyZ2luLXRvcDowIWltcG9ydGFudDt0ZXh0LWFsaWduOnN0YXJ0fSNzY0VkaXRUb2d7d2lkdGg6MTAwJTttaW4taGVpZ2h0OjQ0cHg7bWFyZ2luLXRvcDo0cHg7Zm9udC1zaXplOjFyZW19I3NjRWRpdD4qe21hcmdpbi10b3A6MTBweH0KLnNjQmFyVHtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMHB4O2ZvbnQtZmFtaWx5OidSZWVtIEt1ZmknLCdUYWphd2FsJyxzYW5zLXNlcmlmO2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojRjRFREREO2ZvbnQtc2l6ZToxLjA1cmVtfQouc2NCYXJUOjpiZWZvcmUsLnNjQmFyVDo6YWZ0ZXJ7Y29udGVudDon4peGJztmb250LXNpemU6LjU1cmVtO2NvbG9yOnZhcigtLXN0YXIpfQouc2NCYXJUOjphZnRlcntmbGV4OjE7aGVpZ2h0OjFweDtmb250LXNpemU6MDtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCg5MGRlZyxyZ2JhKDIyNywyMDEsMTQzLC42KSx0cmFuc3BhcmVudCl9CiNzY0JhcntkaXNwbGF5OmZsZXg7Z2FwOjEycHg7b3ZlcmZsb3cteDphdXRvO3BhZGRpbmc6MTJweCA2cHggMTZweDtzY3JvbGxiYXItd2lkdGg6dGhpbjstd2Via2l0LW92ZXJmbG93LXNjcm9sbGluZzp0b3VjaH0KYnV0dG9uLnNjYntmbGV4Om5vbmU7ZGlzcGxheTppbmxpbmUtZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjdweDttaW4taGVpZ2h0OjQ2cHg7cGFkZGluZzo2cHggdmFyKC0tcGQsMTZweCk7Zm9udC1zaXplOjFyZW07Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiNFQ0U1RDg7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCMzYzQ1NWUsIzJhMzA0Myk7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1hYyk7Ym9yZGVyLXJhZGl1czp2YXIoLS1yZCw2cHgpO3RyYW5zZm9ybTpza2V3WCh2YXIoLS1zaywwZGVnKSk7Ym94LXNoYWRvdzppbnNldCAwIDAgMCAycHggcmdiYSgxNywyMCwzMiwuNTUpLDAgMCAxMnB4IGNvbG9yLW1peChpbiBzcmdiLHZhcigtLWFjKSAzNSUsdHJhbnNwYXJlbnQpLDAgNHB4IDAgcmdiYSgwLDAsMCwuNDUpfQpidXR0b24uc2NiOjpiZWZvcmUsYnV0dG9uLnNjYjo6YWZ0ZXJ7Y29udGVudDp2YXIoLS1vLCfil4YnKTtmb250LXNpemU6LjZyZW07Y29sb3I6dmFyKC0tYWMpfQpidXR0b24uc2NiIGJ7Zm9udC1mYW1pbHk6J1JlZW0gS3VmaScsJ1RhamF3YWwnLHNhbnMtc2VyaWY7Zm9udC1zaXplOjEuMDVyZW19CmJ1dHRvbi5zY2Igc21hbGx7Zm9udC1zaXplOi44cmVtO2ZvbnQtd2VpZ2h0OjUwMDtvcGFjaXR5Oi44fQpidXR0b24uc2NiOm5vdCg6ZGlzYWJsZWQpOmFjdGl2ZXt0cmFuc2Zvcm06c2tld1godmFyKC0tc2ssMGRlZykpIHRyYW5zbGF0ZVkoM3B4KTtib3gtc2hhZG93Omluc2V0IDAgMCAwIDJweCByZ2JhKDE3LDIwLDMyLC41NSksMCAwIDE0cHggY29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tYWMpIDU1JSx0cmFuc3BhcmVudCksMCAxcHggMCByZ2JhKDAsMCwwLC40NSl9CmJ1dHRvbi5zY2Iub257YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCNGNUVGRTMsI0RERDNCRSk7Y29sb3I6IzNCNDI1NX0KYnV0dG9uLnNjYi5vbiBiLGJ1dHRvbi5zY2Iub246OmJlZm9yZSxidXR0b24uc2NiLm9uOjphZnRlcntjb2xvcjojNmI1YTJjfQpidXR0b24uc2NiLWFkZHstLXBkOjE4cHg7Ym9yZGVyLXN0eWxlOmRhc2hlZDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JveC1zaGFkb3c6bm9uZTtjb2xvcjp2YXIoLS1zdGFyKTtmb250LXNpemU6MS4zcmVtfQpidXR0b24uc2NiLWFkZDo6YmVmb3JlLGJ1dHRvbi5zY2ItYWRkOjphZnRlcntjb250ZW50Om5vbmV9Ci5zY3BpY2t7ZGlzcGxheTpmbGV4O2ZsZXgtd3JhcDp3cmFwO2dhcDoxMHB4O2FsaWduLWl0ZW1zOmNlbnRlcn0KYnV0dG9uLnNjY3t3aWR0aDozOHB4O2hlaWdodDozOHB4O21pbi1oZWlnaHQ6MzhweDtwYWRkaW5nOjA7Ym9yZGVyLXJhZGl1czo1MCU7YmFja2dyb3VuZDpyYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDM1JSAzMCUsI2ZmZix2YXIoLS1hYykgNTUlLGNvbG9yLW1peChpbiBzcmdiLHZhcigtLWFjKSA0NSUsIzEwMTMxZikpO2JveC1zaGFkb3c6MCAwIDAgMnB4ICMyYTMwNDIsMCAwIDAgM3B4IHJnYmEoMjI3LDIwMSwxNDMsLjUpfQpidXR0b24uc2NjLm9ue2JveC1zaGFkb3c6MCAwIDAgMnB4ICMyYTMwNDIsMCAwIDAgNHB4ICNmZmYzZDAsMCAwIDE0cHggdmFyKC0tYWMpfQouc2NwcmV2e2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjttaW4taGVpZ2h0OjU0cHg7cGFkZGluZzo4cHg7Ym9yZGVyLXJhZGl1czo4cHg7YmFja2dyb3VuZDpyZ2JhKDE0LDE3LDI4LC41KTtib3JkZXI6MXB4IGRhc2hlZCByZ2JhKDIyNywyMDEsMTQzLC4zNSl9CgovKiA9PT09PSDYp9mE2KPZgdmD2KfYsSArINin2YTYo9mB2YPYp9ixINin2YTZhdmG2YHYsNipID09PT09ICovCi5ob21lUm93e2Rpc3BsYXk6ZmxleDtnYXA6MTBweDt3aWR0aDoxMDAlO21hcmdpbi10b3A6MTZweDtmbGV4LXdyYXA6d3JhcDtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyfQouaG9tZVJvdyBidXR0b257ZmxleDoxO21pbi13aWR0aDoxNDBweDtwYWRkaW5nOjEycHggMTBweDtmb250LXNpemU6MS4wNXJlbTttYXJnaW46MH0KLmNudHtkaXNwbGF5OmlubGluZS1ibG9jazttaW4td2lkdGg6MjRweDtwYWRkaW5nOjAgN3B4O21hcmdpbi1pbmxpbmUtc3RhcnQ6NnB4O2JvcmRlci1yYWRpdXM6OTk5cHg7YmFja2dyb3VuZDp2YXIoLS1zdGFyKTtjb2xvcjojMUIxNzM4O2ZvbnQtc2l6ZTouOXJlbTtsaW5lLWhlaWdodDoyNHB4fQouaWRlYXtwb3NpdGlvbjpyZWxhdGl2ZTt0b3VjaC1hY3Rpb246cGFuLXk7dHJhbnNpdGlvbjp0cmFuc2Zvcm0gLjJzLG9wYWNpdHkgLjJzfQouaWRlYS5kcmFnZ2luZ3t0cmFuc2l0aW9uOm5vbmV9Ci5pZGVhLnN0cnVjayAuZWRpdG9ye3RleHQtZGVjb3JhdGlvbjpub25lO29wYWNpdHk6MTtwb2ludGVyLWV2ZW50czpub25lfQouaWRlYS5zdHJ1Y2sgLmNoaXBzLC5pZGVhLnN0cnVjayAucGljaywuaWRlYS5zdHJ1Y2sgLnN1Z1RhZ3tkaXNwbGF5Om5vbmV9Ci5zdHJpa2VPdntkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMHB4O21hcmdpbjowIDAgMTJweDtwYWRkaW5nOjlweCAxMnB4O2JvcmRlci1yYWRpdXM6NnB4O3RleHQtYWxpZ246c3RhcnQ7YmFja2dyb3VuZDpyZ2JhKDEyNywxMjcsMTI3LC4xNCk7Ym9yZGVyOjFweCBzb2xpZCByZ2JhKDEyNywxMjcsMTI3LC4zMik7Y29sb3I6dmFyKC0taW5rKTthbmltYXRpb246b3ZJbiAuMjVzIGVhc2Utb3V0fQouc3RyaWtlT3YgLnNvSWN7ZmxleDpub25lO3dpZHRoOjI2cHg7aGVpZ2h0OjI2cHg7Ym9yZGVyLXJhZGl1czo1cHg7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO2JhY2tncm91bmQ6cmdiYSgxMjcsMTI3LDEyNywuMjIpfQouc3RyaWtlT3YgLnNvSWMgc3Zne3dpZHRoOjE4cHg7aGVpZ2h0OjE4cHg7ZmlsbDpub25lO3N0cm9rZTpjdXJyZW50Q29sb3I7c3Ryb2tlLXdpZHRoOjI7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kfQouc3RyaWtlT3YgYntmbGV4OjE7Zm9udC1zaXplOi45NXJlbTtmb250LXdlaWdodDo3MDB9Ci5zdHJpa2VPdiBidXR0b257ZmxleDpub25lO21hcmdpbjowO3BhZGRpbmc6NXB4IDEycHg7bWluLWhlaWdodDozNHB4O2ZvbnQtc2l6ZTouODhyZW19CkBrZXlmcmFtZXMgb3ZJbntmcm9te29wYWNpdHk6MDt0cmFuc2Zvcm06dHJhbnNsYXRlWSgtNHB4KX10b3tvcGFjaXR5OjE7dHJhbnNmb3JtOm5vbmV9fQpAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246cmVkdWNlKXsuc3RyaWtlT3Z7YW5pbWF0aW9uOm5vbmV9fQouaWRlYS5zdHJ1Y2t7Ym9yZGVyLWNvbG9yOnJnYmEoMTI3LDEyNywxMjcsLjQpfQouc2hJdGVtLC5kbkl0ZW0sLmRuU3Vte2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZyxyZ2JhKDYwLDY5LDk0LC45NikscmdiYSg0Miw0OCw2NywuOTYpKTtib3JkZXI6MXB4IHNvbGlkIHJnYmEoMjI3LDIwMSwxNDMsLjQ1KTtib3JkZXItcmFkaXVzOjEwcHg7Ym94LXNoYWRvdzppbnNldCAwIDAgMCAzcHggcmdiYSgxNywyMCwzMiwuNTUpLGluc2V0IDAgMCAwIDRweCByZ2JhKDIyNywyMDEsMTQzLC4yKSwwIDEwcHggMjZweCByZ2JhKDAsMCwwLC4zNSl9Ci5kblN1bXtib3JkZXItY29sb3I6dmFyKC0tc3Rhcik7Zm9udC1mYW1pbHk6J1JlZW0gS3VmaScsJ1RhamF3YWwnLHNhbnMtc2VyaWY7Y29sb3I6I0Y0RURERH0KLnN0YXJzIGJ1dHRvbntiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JveC1zaGFkb3c6bm9uZTtjb2xvcjpyZ2JhKDIyNywyMDEsMTQzLC4zKX0KLnN0YXJzIGJ1dHRvbi5vbntjb2xvcjp2YXIoLS1zdGFyKTt0ZXh0LXNoYWRvdzowIDAgMTJweCByZ2JhKDIyNywyMDEsMTQzLC43KX0KLnNoQWN0IGJ1dHRvbi5kYW5nZXIuc3VyZXtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxODBkZWcsI2U1OGE4YSwjYjg0YTRhKTtjb2xvcjojZmZmO2JvcmRlci1jb2xvcjojZmZkMGQwfQouY250e2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZywjRjBEREE4LCNEM0JFOEUpO2NvbG9yOiMyYTI0MTh9CiNhZGRJZGVhQnRue21hcmdpbjowIDAgMTRweH0KI3NTaGVsZiwjc0RvbmV7anVzdGlmeS1jb250ZW50OmZsZXgtc3RhcnQ7cGFkZGluZy10b3A6MjhweDtwYWRkaW5nLWlubGluZS1zdGFydDo1NnB4fQojc1NoZWxmIGgxLCNzRG9uZSBoMXtmb250LXNpemU6MS44cmVtfQojc1NoZWxmIHAubGVhZCwjc0RvbmUgcC5sZWFke21heC13aWR0aDpub25lO21hcmdpbi1ib3R0b206MThweH0KLnNoSXRlbSwuZG5JdGVte3dpZHRoOjEwMCU7dGV4dC1hbGlnbjpzdGFydDtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2JvcmRlcjoycHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoxNnB4O3BhZGRpbmc6MTRweDttYXJnaW4tYm90dG9tOjEycHh9Ci5zaFR4dHtsaW5lLWhlaWdodDoyO3doaXRlLXNwYWNlOnByZS13cmFwO2ZvbnQtc2l6ZToxLjA1cmVtO21hcmdpbi1ib3R0b206MTBweH0KLnNoVHh0IC5jaGlwe2Rpc3BsYXk6aW5saW5lLWJsb2NrO21pbi1oZWlnaHQ6MDtwYWRkaW5nOjAgMTBweDttYXJnaW46MCAycHg7Zm9udC1zaXplOi44NXJlbTtsaW5lLWhlaWdodDoxLjc7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1zdGFyKTtjb2xvcjp2YXIoLS1pbmspO2JvcmRlci1yYWRpdXM6OTk5cHh9Ci5zaEFjdHtkaXNwbGF5OmZsZXg7Z2FwOjhweDtmbGV4LXdyYXA6d3JhcH0KLnNoQWN0IGJ1dHRvbntmbGV4OjE7cGFkZGluZzoxMHB4IDEycHg7Zm9udC1zaXplOjFyZW07bWluLWhlaWdodDo0NHB4O21hcmdpbjowfQouc2hBY3QgYnV0dG9uLmRhbmdlci5zdXJle2JhY2tncm91bmQ6I2M2MjgyODtjb2xvcjojZmZmO2JvcmRlci1jb2xvcjojYzYyODI4fQouZG5EYXRle2NvbG9yOnZhcigtLXNvZnQpO2ZvbnQtc2l6ZTouODVyZW07bWFyZ2luLWJvdHRvbTo2cHh9Ci5kblJvd3tkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMHB4O21hcmdpbjoxMHB4IDA7ZmxleC13cmFwOndyYXB9Ci5kblJvdyBsYWJlbHtmb250LXdlaWdodDo3MDA7bWluLXdpZHRoOjg0cHh9Ci5kblJvdyBpbnB1dHtmbGV4OjE7bWluLXdpZHRoOjEyMHB4O21hcmdpbjowO2ZvbnQtc2l6ZToxLjFyZW19Ci5zdGFyc3tkaXNwbGF5OmZsZXg7Z2FwOjJweDtkaXJlY3Rpb246bHRyfQouc3RhcnMgYnV0dG9ue2JhY2tncm91bmQ6dHJhbnNwYXJlbnQ7Y29sb3I6dmFyKC0tc29mdCk7Ym9yZGVyOjA7cGFkZGluZzowIDNweDttaW4taGVpZ2h0OjQwcHg7Zm9udC1zaXplOjEuOXJlbTtsaW5lLWhlaWdodDoxfQouc3RhcnMgYnV0dG9uLm9ue2NvbG9yOnZhcigtLXN0YXIpfQouZW1wdHl7Y29sb3I6dmFyKC0tc29mdCk7cGFkZGluZzoyNnB4IDhweDtsaW5lLWhlaWdodDoyfQouZG5TdW17d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O2ZvbnQtd2VpZ2h0OjkwMDtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2JvcmRlcjoycHggc29saWQgdmFyKC0tc3Rhcik7Ym9yZGVyLXJhZGl1czoxMnB4O3BhZGRpbmc6MTBweCAxMnB4O21hcmdpbi1ib3R0b206MTRweH0KI3RoRG9uZUJ0bntkaXNwbGF5Om5vbmU7bWFyZ2luLXRvcDoxMnB4fQoKI3AxQmFubmVye3dpZHRoOjEwMCU7dGV4dC1hbGlnbjpjZW50ZXI7Zm9udC13ZWlnaHQ6OTAwO21hcmdpbjowIDAgOHB4O3BhZGRpbmc6OHB4IDEycHg7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1zdGFyKTtib3JkZXItcmFkaXVzOjEycHg7YmFja2dyb3VuZDp2YXIoLS1jYXJkKX0KLnByb0d7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O21hcmdpbjoxNHB4IDAgNnB4O2ZvbnQtd2VpZ2h0OjkwMDtjb2xvcjp2YXIoLS1zdGFyKX0KLnByb1J7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtnYXA6MTBweDt3aWR0aDoxMDAlO21hcmdpbjowIDAgOHB4O3BhZGRpbmc6MTBweCAxMnB4O2JvcmRlcjoycHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoxMnB4O2JhY2tncm91bmQ6dmFyKC0tY2FyZCk7dGV4dC1hbGlnbjpzdGFydH0KLnByb1IgYntmbGV4OjE7Zm9udC13ZWlnaHQ6NzAwfQoucHJvUiBidXR0b257bWFyZ2luOjA7d2lkdGg6YXV0bzttaW4td2lkdGg6OTJweDtwYWRkaW5nOjhweCAxNHB4fQo8L3N0eWxlPgo8L2hlYWQ+Cjxib2R5PgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiBvbiIgaWQ9InMxIj4KICA8aDE+2LXYp9mG2Lkg2KfZhNmF2K3YqtmI2Yk8L2gxPgogIDxwPtmF2YYg2KfZhNmB2YPYsdipINil2YTZiSDYp9mE2YHZitiv2YrZiNiMINiu2LfZiNipINio2K7Yt9mI2KkuPC9wPgogIDxidXR0b24gaWQ9InJlc3VtZUJ0biIgc3R5bGU9ImRpc3BsYXk6bm9uZSI+PC9idXR0b24+CiAgPGJ1dHRvbiBpZD0ic3RhcnQiPtin2YTYqNiv2KE8L2J1dHRvbj4KICA8ZGl2IGNsYXNzPSJob21lUm93Ij4KICAgIDxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0iZ2hvc3QiIGlkPSJzaGVsZkJ0biI+8J+SoSDYp9mE2KPZgdmD2KfYsTxzcGFuIGNsYXNzPSJjbnQiIGlkPSJzaGVsZkNudCI+MDwvc3Bhbj48L2J1dHRvbj4KICAgIDxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0iZ2hvc3QiIGlkPSJkb25lQnRuIj7Yp9mE2KPZgdmD2KfYsSDYp9mE2YXZhtmB2LDYqTxzcGFuIGNsYXNzPSJjbnQiIGlkPSJkb25lQ250Ij4wPC9zcGFuPjwvYnV0dG9uPgogIDwvZGl2Pgo8L3NlY3Rpb24+Cgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0ic1ZpZCI+CiAgPGRpdiBjbGFzcz0iaGVybyIgYXJpYS1oaWRkZW49InRydWUiPvCfjp7vuI88L2Rpdj4KICA8aDEgc3R5bGU9ImZvbnQtc2l6ZToxLjhyZW0iPtmG2YjYuSDYp9mE2YHZitiv2YrZiNifPC9oMT4KICA8ZGl2IGNsYXNzPSJhbnMiPjxidXR0b24gaWQ9InZpZFNob3J0Ij7YtNmI2LHYqjwvYnV0dG9uPjxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0idmlkTG9uZyIgc3R5bGU9Im1hcmdpbjowIj7ZgdmK2K/ZitmIINi32YjZitmEPC9idXR0b24+PC9kaXY+CiAgPGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJ2aWRCYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0iczIiPgogIDxkaXYgY2xhc3M9Imhlcm8iPjxzdmcgY2xhc3M9InN0YXIgcHVsc2UiIHZpZXdCb3g9IjAgMCAyNCAyNCIgYXJpYS1oaWRkZW49InRydWUiPjxwYXRoIGQ9Ik0xMiAxLjVsMi45IDYuNiA3LjEuNy01LjQgNC43IDEuNiA3LTYuMi0zLjctNi4yIDMuNyAxLjYtN0wyIDguOGw3LjEtLjd6Ii8+PC9zdmc+PC9kaXY+CiAgPGRpdiBjbGFzcz0iYnViYmxlIj4KICAgIDxwPtmF2LHYrdio2YvYpyEg2KPYudix2YEg2KXZhtmDINiq2KjZiiDZhdiz2KfYudiv2KnYjCDZiNmH2LDYpyDYp9mE2KPZhdixINmF2KrYudio2Iwg2YTYsNinINio2YbYuNmF2Ycg2YTZgyDZhdmGINin2YTYqNiv2KfZitipLjwvcD4KICAgIDxwPtmB2YPZkdixINio2YHZg9ix2Kkg2KrZg9mI2YYg2YXYtNmI2YLYqSDZhNmIINi02KfZh9iv2KrZh9in2Iwg2YjZhNmK2LMg2YTZiCDZhNi52KjYqtmH2KcuINiq2K7ZitmR2YQg2LDZhNmD2Iwg2YjYqNi52K/Zh9inINin2YPYqtioINij2Yog2YHZg9ix2Kkg2KrYrNmK2YMuPC9wPgogIDwvZGl2PgogIDxidXR0b24gaWQ9Im5leHQiPtin2YTYqtin2YTZijwvYnV0dG9uPgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0iYmFjazEiPtix2KzZiNi5PC9idXR0b24+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJzY3JlZW4iIGlkPSJzSGF2ZSI+CiAgPGRpdiBjbGFzcz0iaGVybyIgYXJpYS1oaWRkZW49InRydWUiPvCfkqE8L2Rpdj4KICA8aDEgc3R5bGU9ImZvbnQtc2l6ZToxLjhyZW0iPtmH2YQg2LnZhtiv2YMg2YHZg9ix2KnYnzwvaDE+CiAgPGRpdiBjbGFzcz0iYW5zIj48YnV0dG9uIGlkPSJoYXZlWWVzIj7Zhti52YXYjCDYudmG2K/ZijwvYnV0dG9uPjxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0iaGF2ZU5vIiBzdHlsZT0ibWFyZ2luOjAiPtmE2KfYjCDZhdinINi52YbYr9mKPC9idXR0b24+PC9kaXY+CiAgPGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJoYXZlQmFjayI+2LHYrNmI2Lk8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InNLaW5kIj4KICA8ZGl2IGNsYXNzPSJoZXJvIiBhcmlhLWhpZGRlbj0idHJ1ZSI+8J+OrzwvZGl2PgogIDxoMSBzdHlsZT0iZm9udC1zaXplOjEuOHJlbSI+2KfYrtiq2LEg2YXYs9iq2YjZiSDZgdmD2LHYqtmDPC9oMT4KICA8ZGl2IGNsYXNzPSJhbnMiPjxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0ia2luZEVhc3kiIHN0eWxlPSJtYXJnaW46MCI+2LnYp9iv2YrYqSDCtyDZgdmD2LHYqTwvYnV0dG9uPjxidXR0b24gaWQ9ImtpbmRTdHJvbmciPtmC2YjZitipIMK3IDMg2KPZgdmD2KfYsTwvYnV0dG9uPjxidXR0b24gaWQ9ImtpbmRMZWdlbmQiPtij2LPYt9mI2LHZitipIMK3IDUg2KPZgdmD2KfYsTwvYnV0dG9uPjwvZGl2PgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0ia2luZEJhY2siPtix2KzZiNi5PC9idXR0b24+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJzY3JlZW4iIGlkPSJzTWluZSI+CiAgPGRpdiBjbGFzcz0iaGVybyIgYXJpYS1oaWRkZW49InRydWUiPuKcje+4jzwvZGl2PgogIDxoMSBzdHlsZT0iZm9udC1zaXplOjEuOHJlbSI+2KfZg9iq2Kgg2YHZg9ix2KrZgzwvaDE+CiAgPHA+2YTYp9iy2YUg2KfZhNij2LTYsdi32Kkg2KfZhNij2LHYqNi52Kkg2K/Yp9iu2YQg2YHZg9ix2KrZg9iMINmI2KfZhNmD2YjZhdmK2K/ZitinINin2K7YqtmK2KfYsdmK2KkuPC9wPgogIDxkaXYgaWQ9Im1pbmVCb3giIHN0eWxlPSJ3aWR0aDoxMDAlIj48L2Rpdj4KICA8ZGl2IGNsYXNzPSJoaW50IiBpZD0ibWluZUhpbnQiIGFyaWEtbGl2ZT0icG9saXRlIj48L2Rpdj4KICA8YnV0dG9uIGlkPSJtaW5lR28iIGRpc2FibGVkPtin2YTYqtin2YTZijwvYnV0dG9uPgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0ibWluZUJhY2siPtix2KzZiNi5PC9idXR0b24+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJzY3JlZW4iIGlkPSJzRWFzeSI+CiAgPGRpdiBjbGFzcz0iaGVybyIgYXJpYS1oaWRkZW49InRydWUiPvCfjLE8L2Rpdj4KICA8aDEgc3R5bGU9ImZvbnQtc2l6ZToxLjhyZW0iPtmB2YPYsdipINi52KfYr9mK2Kk8L2gxPgogIDxwPtmB2YPYsdipINmI2K3Yr9ip2Iwg2YjYtNix2YrYt9mK2YYg2KPZiCDYo9mD2KvYsSDYqNiv2YjZhiDYrdivINij2LnZhNmJLjwvcD4KICA8ZGl2IGNsYXNzPSJidWxiUm93Ij48YnV0dG9uIHR5cGU9ImJ1dHRvbiIgY2xhc3M9Imdob3N0IGljb25idG4iIGlkPSJlYXN5QnVsYiIgYXJpYS1sYWJlbD0i2KPYqNi62Ykg2YHZg9ix2Kkg2YLZiNmK2KkiPvCfkqE8L2J1dHRvbj48c3BhbiBjbGFzcz0iaGludCIgc3R5bGU9Im1hcmdpbjowIj7Yqtio2Yog2YHZg9ix2Kkg2YLZiNmK2KnYnyDYp9i22LrYtyDYp9mE2YXYtdio2KfYrTwvc3Bhbj48L2Rpdj4KICA8ZGl2IGlkPSJlYXN5Qm94IiBzdHlsZT0id2lkdGg6MTAwJSI+PC9kaXY+CiAgPGRpdiBjbGFzcz0iaGludCIgaWQ9ImVhc3lIaW50IiBhcmlhLWxpdmU9InBvbGl0ZSI+PC9kaXY+CiAgPGJ1dHRvbiBpZD0iZWFzeUdvIiBkaXNhYmxlZD7Yp9mE2KrYp9mE2Yo8L2J1dHRvbj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9ImVhc3lCYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8ZGl2IGlkPSJnU2hlZXQiIHJvbGU9ImRpYWxvZyIgYXJpYS1tb2RhbD0idHJ1ZSIgYXJpYS1sYWJlbD0i2KfZhNmF2LXYqNin2K0iPjxkaXYgY2xhc3M9ImdzIj4KICA8aDI+8J+SoSDYo9mC2K/YsSDYo9i52LfZitmDINmB2YPYsdipPC9oMj4KICA8cD7Yo9iz2KrYt9mK2Lkg2KPZhiDYo9i52LfZitmDINmB2YPYsdipINmE2YXYpyDYqtix2YrYr9iMINmE2YPZhiDZitis2Kgg2KPZhiDYqtiu2KrYp9ixINmG2YjYuSDYp9mE2YHZg9ix2KkgwqvYudin2K/ZitipwrsuPC9wPgogIDxkaXYgY2xhc3M9ImdzYiI+PGJ1dHRvbiB0eXBlPSJidXR0b24iIGlkPSJnc0dvIj7Yp9mE2KfZhtiq2YLYp9mEINmE2YTZgdmD2LHYqSDYp9mE2LnYp9iv2YrYqTwvYnV0dG9uPjxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0iZ2hvc3QiIGlkPSJnc05vIj7YpdmE2LrYp9ihPC9idXR0b24+PC9kaXY+CjwvZGl2PjwvZGl2Pgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0ic0dlbiI+CiAgPGRpdiBjbGFzcz0iaGVybyIgaWQ9ImdJY29uIiBhcmlhLWhpZGRlbj0idHJ1ZSI+8J+SoTwvZGl2PgogIDxoMSBpZD0iZ1RpdGxlIiBzdHlsZT0iZm9udC1zaXplOjEuOHJlbSI+PC9oMT4KICA8cCBpZD0iZ1RleHQiPjwvcD4KICA8ZGl2IGlkPSJnQm9keSIgc3R5bGU9IndpZHRoOjEwMCUiPjwvZGl2PgogIDxkaXYgY2xhc3M9ImhpbnQiIGlkPSJnSGludCIgYXJpYS1saXZlPSJwb2xpdGUiPjwvZGl2PgogIDxkaXYgY2xhc3M9ImFucyIgaWQ9ImdCdG5zIj48L2Rpdj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9ImdCYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0iczMiPgogIDxkaXYgY2xhc3M9Imhlcm8iIGFyaWEtaGlkZGVuPSJ0cnVlIj7wn5qAPC9kaXY+CiAgPGgxPtiu2YXYsyDYo9mB2YPYp9ixPC9oMT4KICA8cCBjbGFzcz0ibGVhZCI+2KfYs9it2Kgg2KfZhNi02LHYp9mK2Lcg2KfZhNij2LHYqNi52Kkg2K/Yp9iu2YQg2YPZhCDZgdmD2LHYqSDZiNiq2YLYr9ixINiq2LLZitivINmF2YbZh9inINio2K/ZiNmGINit2K/YjCDYq9mFINin2K7YqtixINin2YTYo9mB2LbZhC4g2YjYo9mKINmB2YPYsdipINmF2Kcg2KrYqNmK2YfYpyDYp9iz2K3YqNmH2Kcg2KjYpdi12KjYudmDINmK2YXZitmGINij2Ygg2YrYs9in2LEg2LnYtNin2YYg2KrYtNi32KjZh9inLjwvcD4KICA8ZGl2IGNsYXNzPSJidWxiUm93Ij48YnV0dG9uIHR5cGU9ImJ1dHRvbiIgY2xhc3M9Imdob3N0IGljb25idG4iIGlkPSJ0aWVyQnVsYiIgYXJpYS1sYWJlbD0i2KPYqNi62Ykg2YHZg9ix2Kkg2KzYp9mH2LLYqSI+8J+SoTwvYnV0dG9uPjxzcGFuIGNsYXNzPSJoaW50IiBzdHlsZT0ibWFyZ2luOjAiPtiq2KjZiiDZgdmD2LHYqSDYrNin2YfYstip2J8g2KfYtti62Lcg2KfZhNmF2LXYqNin2K08L3NwYW4+PC9kaXY+CiAgPGRpdiBpZD0iaWRlYXMiIHN0eWxlPSJ3aWR0aDoxMDAlIj48L2Rpdj4KICA8ZGl2IGNsYXNzPSJoaW50IiBpZD0iaGludDMiIGFyaWEtbGl2ZT0icG9saXRlIj48L2Rpdj4KICA8YnV0dG9uIGlkPSJnbzMiIGRpc2FibGVkPtin2YTYqtin2YTZijwvYnV0dG9uPgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0iYmFjazIiPtix2KzZiNi5PC9idXR0b24+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJzY3JlZW4iIGlkPSJzU2hlbGYiPgogIDxkaXYgY2xhc3M9Imhlcm8iIGFyaWEtaGlkZGVuPSJ0cnVlIj7wn5KhPC9kaXY+CiAgPGgxPtin2YTYo9mB2YPYp9ixPC9oMT4KICA8cCBjbGFzcz0ibGVhZCI+2KfZhNij2YHZg9in2LEg2KfZhNmE2Yog2LTYt9io2KrZh9inINmF2K3ZgdmI2LjYqSDZh9mG2KfYjCDYqtix2KzZkdi52YfYpyDZhNij2Yog2YjZgtiqLjwvcD4KICA8ZGl2IGlkPSJzaGVsZkxpc3QiIHN0eWxlPSJ3aWR0aDoxMDAlIj48L2Rpdj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9InNoZWxmQmFjayI+2LHYrNmI2Lk8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InNEb25lIj4KICA8ZGl2IGNsYXNzPSJoZXJvIiBhcmlhLWhpZGRlbj0idHJ1ZSI+8J+PhjwvZGl2PgogIDxoMT7Yp9mE2KPZgdmD2KfYsSDYp9mE2YXZhtmB2LDYqTwvaDE+CiAgPHAgY2xhc3M9ImxlYWQiPtmD2YQg2YHZg9ix2Kkg2YjYtdmE2Kog2YTZhtmH2KfZitipINin2YTYqtmG2YHZitiwINiq2YbYrdmB2Lgg2YfZhtinLiDYudiv2ZHZhCDZhdi02KfZh9iv2KfYqtmH2Kcg2YjYqtmC2YrZitmF2YfYpyDYrdiz2Kgg2KPYr9in2KbZh9inINmB2Yog2YrZiNiq2YrZiNioLjwvcD4KICA8ZGl2IGlkPSJkb25lU3VtIiBjbGFzcz0iZG5TdW0iIHN0eWxlPSJkaXNwbGF5Om5vbmUiPjwvZGl2PgogIDxkaXYgaWQ9ImRvbmVMaXN0IiBzdHlsZT0id2lkdGg6MTAwJSI+PC9kaXY+CiAgPGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJkb25lQmFjayI+2LHYrNmI2Lk8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InNJbnRybyI+CiAgPGRpdiBpZD0ic2NlbmUiIGFyaWEtbGl2ZT0icG9saXRlIj48ZGl2IGlkPSJzY0ljb24iIGFyaWEtaGlkZGVuPSJ0cnVlIj48L2Rpdj48aDEgaWQ9InNjVGl0bGUiPjwvaDE+PHAgaWQ9InNjVGV4dCI+PC9wPjwvZGl2PgogIDxkaXYgaWQ9ImRvdHMiIGFyaWEtaGlkZGVuPSJ0cnVlIj48L2Rpdj4KICA8YnV0dG9uIGlkPSJpbnRyb0dvIj7Yp9mE2KrYp9mE2Yo8L2J1dHRvbj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9ImludHJvQmFjayI+2LHYrNmI2Lk8L2J1dHRvbj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9ImludHJvU2tpcCI+2KrYrti32Yo8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InM0Ij4KICA8ZGl2IGlkPSJ0b3RhbEluZm8iIGFyaWEtbGl2ZT0icG9saXRlIiBzdHlsZT0id2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O2ZvbnQtd2VpZ2h0OjkwMDtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2JvcmRlcjoycHggc29saWQgdmFyKC0tc3Rhcik7Ym9yZGVyLXJhZGl1czoxMnB4O3BhZGRpbmc6MTBweCAxNHB4O21hcmdpbi1ib3R0b206MTBweCI+PC9kaXY+CiAgPGRpdiBpZD0icGFydEluZm8iIHN0eWxlPSJ3aWR0aDoxMDAlO3RleHQtYWxpZ246c3RhcnQ7Zm9udC13ZWlnaHQ6NzAwO21hcmdpbi1ib3R0b206OHB4Ij48L2Rpdj4KICA8ZGl2IGlkPSJyZWN0cyIgcm9sZT0iZ3JvdXAiIGFyaWEtbGFiZWw9Itij2KzYstin2KEg2KfZhNmB2YrYr9mK2YgiPjwvZGl2PgogIDxkaXYgc3R5bGU9IndpZHRoOjEwMCU7ZGlzcGxheTpmbGV4O2p1c3RpZnktY29udGVudDpmbGV4LXN0YXJ0O21hcmdpbi1ib3R0b206MTBweCI+PGJ1dHRvbiBjbGFzcz0iZ2hvc3QgaWNvbmJ0biIgaWQ9ImlkZWFCdG4iIGFyaWEtbGFiZWw9Itin2YTZgdmD2LHYqSDYp9mE2KPYs9in2LPZitipIiBhcmlhLWV4cGFuZGVkPSJmYWxzZSI+PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIHdpZHRoPSIyNiIgaGVpZ2h0PSIyNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PHBhdGggZD0iTTkgMThoNk0xMCAyMWg0TTEyIDNhNiA2IDAgMCAwLTMuNSAxMC45Yy42LjUgMSAxLjIgMSAyLjFoNWMwLS45LjQtMS42IDEtMi4xQTYgNiAwIDAgMCAxMiAzeiIvPjwvc3ZnPjwvYnV0dG9uPjwvZGl2PgogIDxkaXYgaWQ9ImNob3NlbiIgc3R5bGU9ImRpc3BsYXk6bm9uZSI+PC9kaXY+CiAgPGxhYmVsIGZvcj0idGl0bGU0IiBpZD0idGl0bGVMYmwiIHN0eWxlPSJkaXNwbGF5Om5vbmU7dGV4dC1hbGlnbjpzdGFydDtmb250LXdlaWdodDo3MDA7bWFyZ2luOjAgMCA2cHg7d2lkdGg6MTAwJSI+2KfZg9iq2Kgg2LnZhtmI2KfZhiDZgdmD2LHYqtmDINin2YTZhdiu2KrYtdix2Kkg2KfZhNiq2Yog2LPYqtit2K/YqyDZgdmKINmH2LDYpyDYp9mE2KzYstihPC9sYWJlbD4KICA8aW5wdXQgY2xhc3M9ImZpZWxkIiBpZD0idGl0bGU0IiBtYXhsZW5ndGg9IjQwIiBzdHlsZT0iZGlzcGxheTpub25lO21hcmdpbjowIDAgMTBweDtmb250LXdlaWdodDo3MDA7dGV4dC1hbGlnbjpzdGFydCIgcGxhY2Vob2xkZXI9Itin2YTYudmG2YjYp9mGINmH2YbYpyI+CiAgPGRpdiBpZD0icDFCYW5uZXIiIHN0eWxlPSJkaXNwbGF5Om5vbmUiPuKaoSDYp9mE2LPYsdmK2Lkg2YjYp9mE2LrZitixINin2YTZhdiq2YjZgti52Iwg2YPZhCDZh9iw2Kcg2KPYs9in2LMg2KfZhNmG2KzYp9itPC9kaXY+CiAgPGRpdiBjbGFzcz0iYm94IiBzdHlsZT0id2lkdGg6MTAwJSI+PGRpdiBjbGFzcz0iZWRpdG9yIGJpZyIgaWQ9ImVkNCIgY29udGVudGVkaXRhYmxlPSJ0cnVlIiByb2xlPSJ0ZXh0Ym94IiBhcmlhLW11bHRpbGluZT0idHJ1ZSIgYXJpYS1sYWJlbD0i2YXYs9iq2LfZitmEINin2YTYq9mE2KfYq9mK2YYg2KvYp9mG2YrYqSIgZGF0YS1waD0i2KfZg9iq2Kgg2LPZhdipINi02LnZiNix2YrYqTog2KrYtNmI2YrZgiDYo9mIINit2YXYp9izINij2Ygg2YHYttmI2YQg2KPZiCDYp9iz2KrZg9i02KfZgSI+PC9kaXY+PC9kaXY+CiAgPGRpdiBjbGFzcz0idGFicyI+PGJ1dHRvbiBjbGFzcz0idGFiIiBpZD0idGFiQSI+2KfZhNit2K/YqzwvYnV0dG9uPjxidXR0b24gY2xhc3M9InRhYiIgaWQ9InRhYk0iPtin2YTZhdmI2YbYqtin2Kw8L2J1dHRvbj48YnV0dG9uIGNsYXNzPSJ0YWIiIGlkPSJ0YWJGIj7Yp9mE2YXZhdmK2LLYp9iqPC9idXR0b24+PGJ1dHRvbiBjbGFzcz0idGFiIiBpZD0idGFiVCI+2KfZhNiq2YjZgtmK2Ko8L2J1dHRvbj48L2Rpdj4KICA8ZGl2IGlkPSJwYW5lNCIgc3R5bGU9IndpZHRoOjEwMCUiPgogICAgPGRpdiBjbGFzcz0iaGludCIgaWQ9ImhpbnQ0IiBhcmlhLWxpdmU9InBvbGl0ZSI+PC9kaXY+CiAgICA8YnV0dG9uIGlkPSJkb25lNCIgZGlzYWJsZWQ+2KfZhtiq2YfYp9ihPC9idXR0b24+CiAgICA8ZGV0YWlscyBpZD0ic2NCb3giPjxzdW1tYXJ5PuKcqCDYp9mE2KfYrtiq2LXYp9ix2KfYqjwvc3VtbWFyeT4KICAgICAgPGRpdiBpZD0ic2NCYXJXcmFwIj48ZGl2IGNsYXNzPSJzY0JhclQiPti02LHZiti3INin2YTYp9iu2KrYtdin2LHYp9iqPC9kaXY+PGRpdiBpZD0ic2NCYXIiIHJvbGU9Imdyb3VwIiBhcmlhLWxhYmVsPSLYtNix2YrYtyDYp9mE2KfYrtiq2LXYp9ix2KfYqiI+PC9kaXY+PC9kaXY+CiAgICAgIDxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0iZ2hvc3QiIGlkPSJzY0VkaXRUb2ciIGFyaWEtZXhwYW5kZWQ9ImZhbHNlIj7impkg2KrYudiv2YrZhCDYp9mE2KfYrtiq2LXYp9ix2KfYqjwvYnV0dG9uPgogICAgICA8ZGl2IGlkPSJzY0VkaXQiIGhpZGRlbj4KICAgICAgPGRpdiBjbGFzcz0iaGludCI+2KfYtti62Lcg2KPZiiDYstixINmF2YYg2KfZhNi02LHZiti3INmE2YrYr9iu2YQg2YHZiiDZhti12YPYjCDYo9mIINin2YPYqtioINin2YTYp9iz2YUg2YjZg9ix2LEg2KLYrtixINit2LHZgSDZgdmK2YcuINiq2LTYqti62YQg2KjYudivINij2YjZhCDYs9mF2Kkg2LTYudmI2LHZitipLiDZh9mG2Kcg2KrYrtiq2KfYsSDYp9iz2YUg2KfZhNin2K7Yqti12KfYsSDZiNi02YPZhNmHINmI2YTZiNmG2YcuPC9kaXY+CiAgICAgIDxpbnB1dCBjbGFzcz0iZmllbGQiIGlkPSJzY05ldyIgbWF4bGVuZ3RoPSIyMCIgcGxhY2Vob2xkZXI9Itin2YTYp9iz2YUgKNmF2KvZhDog2YTZitix2YrZiNizKSIgYXJpYS1sYWJlbD0i2KfYs9mFINin2YTYp9iu2KrYtdin2LEiPgogICAgICA8aW5wdXQgY2xhc3M9ImZpZWxkIiBpZD0ic2NUeHQiIG1heGxlbmd0aD0iMzAiIHZhbHVlPSLZitmC2YjZhCAtIiBwbGFjZWhvbGRlcj0i2KfZhNmD2YTYp9mFINio2LnYr9mHICjYo9mKINi02YrYjCDYo9mIINin2KrYsdmD2Ycg2YHYp9i22YopIiBhcmlhLWxhYmVsPSLYp9mE2YPZhNin2YUg2KjYudivINin2YTYp9iz2YUiPgogICAgICA8ZGl2IGNsYXNzPSJoaW50Ij7YtNmD2YQg2KfZhNi02LHZiti3PC9kaXY+PGRpdiBjbGFzcz0ic2NwaWNrIiBpZD0ic2NTaGFwZXMiPjwvZGl2PjxkaXYgY2xhc3M9ImhpbnQiPtin2YTZhNmI2YY8L2Rpdj48ZGl2IGNsYXNzPSJzY3BpY2siIGlkPSJzY0NvbG9ycyI+PC9kaXY+PGRpdiBjbGFzcz0ic2NwcmV2IiBpZD0ic2NQcmV2IiBhcmlhLWxpdmU9InBvbGl0ZSI+PC9kaXY+CiAgICAgIDxidXR0b24gdHlwZT0iYnV0dG9uIiBpZD0ic2NBZGQiPtil2LbYp9mB2Kkg2KfZhNin2K7Yqti12KfYsTwvYnV0dG9uPgogICAgICA8ZGl2IGlkPSJzY0xpc3QiPjwvZGl2PgogICAgPC9kaXY+CiAgICA8L2RldGFpbHM+CiAgPC9kaXY+CiAgPGRpdiBpZD0icGFuZU0iIHN0eWxlPSJkaXNwbGF5Om5vbmU7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0Ij4KICAgIDxkaXYgY2xhc3M9ImhpbnQiIGlkPSJtSGVscCI+2KfYtNiu2Lcg2KjYpdi12KjYudmDINmB2YjZgiDYp9mE2YPZhNin2YXYjCDZiNio2LnYr9mH2Kcg2KfYtti62Lcg2LnZhNmJINin2YTZhdmE2YjZkdmGLjwvZGl2PgogICAgPGJ1dHRvbiB0eXBlPSJidXR0b24iIGNsYXNzPSJnaG9zdCIgaWQ9InBpblNyYyIgYXJpYS1sYWJlbD0i2YjYtti5INin2YTYr9io2YjYsyIgc3R5bGU9Im1hcmdpbjowIDAgMTJweDtwYWRkaW5nOjhweCAyMHB4O3RvdWNoLWFjdGlvbjpub25lO2N1cnNvcjpncmFiIj7wn5OMINi22Lkg2K/YqNmI2LM8L2J1dHRvbj4KICAgIDxkaXYgY2xhc3M9Im5lZWRzIiBpZD0ibU5lZWRzQm94Ij48ZGl2IGNsYXNzPSJuZWVkc1QiPtin2YTYp9it2KrZitin2KzYp9iqPC9kaXY+PGRpdiBpZD0ibU5lZWRzTGlzdCI+PC9kaXY+PC9kaXY+CiAgPC9kaXY+CiAgPGRpdiBpZD0icGFuZVQiIHN0eWxlPSJkaXNwbGF5Om5vbmU7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0Ij48ZGl2IGNsYXNzPSJoaW50Ij7Yp9i22LrYtyDYudmE2Ykg2KfZhNmD2YTZhdipINin2YTZhNmKINio2LnYr9mH2Kcg2YrYqNiv2KMg2KrZiNmC2YrYqtiMINmI2KfZg9iq2Kgg2KfZhNir2KfZhtmK2KkgKDAg2KXZhNmJIDMwKS4g2KfYtti62Lcg2LnZhNmJINij2Yog2KrZiNmC2YrYqiDZhNiq2LnYr9mK2YTZhy48L2Rpdj48ZGl2IGNsYXNzPSJuZWVkcyI+PGRpdiBjbGFzcz0ibmVlZHNUIj7Yp9mE2KrZiNmC2YrYqtin2Ko8L2Rpdj48ZGl2IGlkPSJ0TGlzdCI+PC9kaXY+PC9kaXY+PC9kaXY+CiAgPGRpdiBpZD0ibUZvY3VzIiBzdHlsZT0iZGlzcGxheTpub25lO3dpZHRoOjEwMCU7dGV4dC1hbGlnbjpzdGFydCI+CiAgICA8dGV4dGFyZWEgY2xhc3M9ImZpZWxkIiBpZD0ibVRleHQiIGFyaWEtbGFiZWw9Iti32LHZitmC2Kkg2KfZhNmF2YjZhtiq2KfYrCIgcGxhY2Vob2xkZXI9Itin2YPYqtioINi32LHZitmC2Kkg2KfZhNmF2YjZhtiq2KfYrCDYp9mE2YTZiiDYqtio2YrZh9inIiBzdHlsZT0ibWFyZ2luOjAgMCAxMHB4Ij48L3RleHRhcmVhPgogICAgPGRpdiBpZD0ibVNlbCIgY2xhc3M9Im1ub3RlIj48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImFucyI+PGJ1dHRvbiBpZD0ibVNhdmUiPtit2YHYuDwvYnV0dG9uPjxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0ibURlbCIgc3R5bGU9Im1hcmdpbjowIj7YpdmE2LrYp9ihINin2YTYqtit2K/ZitivPC9idXR0b24+PC9kaXY+CiAgPC9kaXY+CiAgPGRpdiBpZD0icGFuZUYiIHN0eWxlPSJkaXNwbGF5Om5vbmU7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0Ij4KICAgIDxkaXYgY2xhc3M9ImhpbnQiPtin2LPYrdioINin2YTYtNix2YrYtyDZiNit2LfZhyDYqNmK2YYg2KfZhNmD2YTYp9mFLiDYp9i22LrYtyDYudmE2Ykg2KfZhNmF2YrYstipINi52LTYp9mGINiq2YPYqtioINi02LHYrdmH2KcuPC9kaXY+CiAgICA8ZGl2IGlkPSJsaWIiPjxkaXYgaWQ9ImxpYkJveCI+PGlucHV0IGlkPSJsaWJOZXciIG1heGxlbmd0aD0iMzAiIGFyaWEtbGFiZWw9Iti02LHZiti3INmF2YrYstipINis2K/ZitivIiBwbGFjZWhvbGRlcj0i2YXZitiy2Kkg2KzYr9mK2K/YqSI+PGJ1dHRvbiB0eXBlPSJidXR0b24iIGlkPSJsaWJBZGQiIGFyaWEtbGFiZWw9Itil2LbYp9mB2KkiPu+8izwvYnV0dG9uPjwvZGl2PjwvZGl2PgogICAgPGlucHV0IHR5cGU9InJhbmdlIiBpZD0ibGliU2Nyb2xsIiBtaW49IjAiIG1heD0iMTAwIiB2YWx1ZT0iMCIgYXJpYS1sYWJlbD0i2KrZhdix2YrYsSDYp9mE2LTYsdin2YrYtyI+CiAgPC9kaXY+CiAgPGJ1dHRvbiBpZD0ibGlua0FsbCIgc3R5bGU9ImRpc3BsYXk6bm9uZTttYXJnaW4tdG9wOjEycHgiPtin2LHYqNi3INin2YTYo9is2LLYp9ihPC9idXR0b24+CiAgPGRpdiBjbGFzcz0iaGludCIgaWQ9ImhpbnRMIiBhcmlhLWxpdmU9InBvbGl0ZSI+PC9kaXY+CiAgPGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJiYWNrMyI+2LHYrNmI2Lk8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InM1Ij4KICA8ZGl2IGNsYXNzPSJoZXJvIiBhcmlhLWhpZGRlbj0idHJ1ZSI+4o+x77iPPC9kaXY+CiAgPGgxPtiq2K7ZitmR2YQg2YHZg9ix2KrZgzwvaDE+CiAgPHA+2YfZhCDYqtiq2YjZgti5INil2YbZh9inINiq2KfYrtiwIDMwINir2KfZhtmK2Kkg2YXZhiDYp9mE2YHZitiv2YrZiNifPC9wPgogIDxkaXYgY2xhc3M9ImFucyI+PGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJhTW9yZSI+2KPZg9ir2LE8L2J1dHRvbj48YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9ImFMZXNzIj7Yo9mC2YQ8L2J1dHRvbj48YnV0dG9uIGlkPSJhWWVzIj7Zhti52YXYjCAzMCDYq9in2YbZitipPC9idXR0b24+PC9kaXY+CiAgPGRpdiBjbGFzcz0iYnViYmxlIiBpZD0iYWR2aWNlIiBzdHlsZT0iZGlzcGxheTpub25lIj48cCBpZD0iYWR2aWNlVGV4dCI+PC9wPjwvZGl2PgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0iYmFjazQiPtix2KzZiNi5PC9idXR0b24+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJzY3JlZW4iIGlkPSJzNiI+CiAgPGRpdiBjbGFzcz0iaGVybyIgYXJpYS1oaWRkZW49InRydWUiPvCflJc8L2Rpdj4KICA8aDEgc3R5bGU9ImZvbnQtc2l6ZToxLjhyZW0iPtij2KzYstin2KEg2YHZitiv2YrZiNmDPC9oMT4KICA8cD7Zh9iw2Kcg2KrYsdiq2YrYqCDYo9is2LLYp9im2YMuPC9wPgogIDxkaXYgaWQ9ImxpbmtMaXN0IiBjbGFzcz0iYnViYmxlIiBzdHlsZT0id2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0Ij48L2Rpdj4KICA8YnV0dG9uIGlkPSJsaW5rR28iPtiq2YU8L2J1dHRvbj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9ImJhY2s1Ij7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+CgoKCgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0ic1J1biI+CiAgPGRpdiBzdHlsZT0id2lkdGg6MTAwJTtkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47YWxpZ24taXRlbXM6Y2VudGVyO21hcmdpbi1ib3R0b206OHB4Ij48ZGl2IGlkPSJydW5JbmZvIiBzdHlsZT0iZm9udC13ZWlnaHQ6NzAwIj48L2Rpdj48YnV0dG9uIGNsYXNzPSJnaG9zdCBpY29uYnRuIiBpZD0icnVuU3RhciIgYXJpYS1sYWJlbD0i2KfYsNmH2Kgg2YTZhNmB2YPYsdipIiBzdHlsZT0iZGlzcGxheTpub25lO2ZvbnQtc2l6ZToxLjRyZW0iPuKtkDwvYnV0dG9uPjwvZGl2PgogIDxkaXYgY2xhc3M9Imhlcm8iIGlkPSJydW5JY29uIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PC9kaXY+CiAgPGgxIGlkPSJydW5UaXRsZSIgc3R5bGU9ImZvbnQtc2l6ZToxLjhyZW0iPjwvaDE+CiAgPHAgaWQ9InJ1blRleHQiPjwvcD4KICA8ZGl2IGlkPSJydW5MaXN0IiBzdHlsZT0id2lkdGg6MTAwJSI+PC9kaXY+CiAgPGRpdiBpZD0icnVuUXVvdGUiIGNsYXNzPSJtbm90ZSIgc3R5bGU9ImRpc3BsYXk6bm9uZTt3aWR0aDoxMDAlO3RleHQtYWxpZ246c3RhcnQ7Zm9udC13ZWlnaHQ6NzAwIj48L2Rpdj4KICA8ZGl2IGlkPSJydW5Ob3RlIiBjbGFzcz0ibW5vdGUiIHN0eWxlPSJkaXNwbGF5Om5vbmU7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0Ij48L2Rpdj4KICA8YnV0dG9uIGlkPSJydW5HbyI+2KfZhNiq2KfZhNmKPC9idXR0b24+CiAgPGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJydW5CYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0ic1ZpZXciPgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0idmlld0JhY2siPuKGkiDYsdis2YjYuSDZhNmE2KrZhtmB2YrYsDwvYnV0dG9uPgogIDxkaXYgaWQ9InZpZXdUaXRsZSI+PC9kaXY+CiAgPGRpdiBpZD0idmlld0JvZHkiIGNsYXNzPSJtbm90ZSI+PC9kaXY+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJzY3JlZW4iIGlkPSJzVGhQaWNrIj4KICA8ZGl2IGNsYXNzPSJoZXJvIiBhcmlhLWhpZGRlbj0idHJ1ZSI+8J+PhjwvZGl2PgogIDxoMSBzdHlsZT0iZm9udC1zaXplOjEuOHJlbSI+2KfYrtiq2LEg2KPZgtmI2Ykg2YHZg9ix2Kk8L2gxPgogIDxwPtin2K7YqtixINmF2YYg2KfZhNij2KzYstin2KEgKNi62YrYsSDYp9mE2KPZiNmEKSDYp9mE2YHZg9ix2Kkg2KfZhNmE2Yog2KrYtdmK2LEg2LXZiNix2KrZgyDYp9mE2YXYtdi62LHYqS4g2KfZhNmF2YLYqtix2K0g2YfZiCDYp9mE2YTZiiDZgdmK2Ycg2KPZg9ir2LEg2LTYsdin2YrYtyDZhdmF2YrYstin2KrYjCDZiNiq2YLYr9ixINiq2K7Yqtin2LEg2LrZitix2YcuPC9wPgogIDxkaXYgaWQ9InRoTGlzdCIgc3R5bGU9IndpZHRoOjEwMCUiPjwvZGl2PgogIDxidXR0b24gaWQ9InRoUGlja0dvIj7Zh9iw2Yog2LXZiNix2KrZiiDYp9mE2YXYtdi62LHYqTwvYnV0dG9uPgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0idGhQaWNrQmFjayI+2LHYrNmI2Lk8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InNUaE5lZWQiPgogIDxkaXYgY2xhc3M9Imhlcm8iIGFyaWEtaGlkZGVuPSJ0cnVlIj7wn5a877iPPC9kaXY+CiAgPGgxIHN0eWxlPSJmb250LXNpemU6MS44cmVtIj7Zh9iw2Yog2KfZhNmB2YPYsdipINmH2Yog2LXZiNix2KrZh9inINin2YTZhdi12LrYsdipPC9oMT4KICA8ZGl2IGlkPSJ0aElkZWFCb3giIGNsYXNzPSJtbm90ZSIgc3R5bGU9IndpZHRoOjEwMCU7dGV4dC1hbGlnbjpzdGFydDtmb250LXdlaWdodDo3MDAiPjwvZGl2PgogIDxkaXYgY2xhc3M9Im5lZWRzIiBzdHlsZT0id2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O21hcmdpbi1ib3R0b206MjBweCI+PGRpdiBjbGFzcz0ibmVlZHNUIj7Yqtit2KrYp9isPC9kaXY+PGRpdiBjbGFzcz0ibXR4dCI+MS0g2LXZiNix2Kkg2LTYrti12YrYqSDZhdmG2KfYs9io2Kk6INi12YjYsdiq2YMg2KPZiCDYtdmI2LHYqSDYqtmF2KvZhCDZgtmG2KfYqtmDPC9kaXY+PC9kaXY+CiAgPGJ1dHRvbiBpZD0idGhOZWVkR28iPtmF2YjYp9mB2YI8L2J1dHRvbj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9InRoTmVlZEJhY2siPtix2KzZiNi5PC9idXR0b24+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJzY3JlZW4iIGlkPSJzVGhLaW5kIj4KICA8ZGl2IGNsYXNzPSJoZXJvIiBhcmlhLWhpZGRlbj0idHJ1ZSI+8J+WvO+4jzwvZGl2PgogIDxoMSBzdHlsZT0iZm9udC1zaXplOjEuOHJlbSI+2KPZiiDYtdmI2LHYqSDZhdi12LrYsdipINiq2KjZitifPC9oMT4KICA8ZGl2IGNsYXNzPSJhbnMiPjxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0idGhLaW5kQmFzaWMiIHN0eWxlPSJtYXJnaW46MCI+2LnYp9iv2YrYqTwvYnV0dG9uPjxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0idGhLaW5kTm9ybWFsIiBzdHlsZT0ibWFyZ2luOjAiPtmC2YjZitipPC9idXR0b24+PGJ1dHRvbiBpZD0idGhLaW5kUHJvIj7Yp9it2KrYsdin2YHZitipPC9idXR0b24+PC9kaXY+CiAgPGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJ0aEtpbmRCYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0ic1RoQmFzaWMiPgogIDxkaXYgY2xhc3M9Imhlcm8iIGFyaWEtaGlkZGVuPSJ0cnVlIj7wn5a877iPPC9kaXY+CiAgPGgxIHN0eWxlPSJmb250LXNpemU6MS44cmVtIj7Yp9mE2LXZiNix2Kkg2KfZhNmF2LXYutix2Kkg2KfZhNi52KfYr9mK2Kk8L2gxPgogIDxwPtin2YbYs9iuINin2YTZhti1INmI2LHZiNitINij2LnYt9mHINmE2YAgQ2hhdEdQVCDZiNij2LHYs9mE2Ycg2YTZhy4g2KfZhNmG2LUg2YXYrtmB2YrYjCDYqtmG2LPYrtmHINmB2YLYty48L3A+CiAgPGJ1dHRvbiBpZD0idGhCYXNpY0NvcHkiIHN0eWxlPSJtYXJnaW4tYm90dG9tOjE0cHgiPtmG2LPYriDYp9mE2YbYtTwvYnV0dG9uPgogIDx0ZXh0YXJlYSBjbGFzcz0iZmllbGQiIGlkPSJ0aEJhc2ljRmIiIHJlYWRvbmx5IHN0eWxlPSJkaXNwbGF5Om5vbmU7bWluLWhlaWdodDoxNDBweCIgYXJpYS1sYWJlbD0i2KfZhNmG2LUg2YTZhNmG2LPYriDYp9mE2YrYr9mI2YoiPjwvdGV4dGFyZWE+CiAgPGRpdiBjbGFzcz0iaGludCIgaWQ9InRoQmFzaWNIaW50IiBhcmlhLWxpdmU9InBvbGl0ZSI+PC9kaXY+CiAgPGRpdiBjbGFzcz0ibmVlZHMiIHN0eWxlPSJ3aWR0aDoxMDAlO3RleHQtYWxpZ246c3RhcnQ7bWFyZ2luLWJvdHRvbToyMHB4Ij48ZGl2IGNsYXNzPSJuZWVkc1QiPtmF2YTYp9it2LjYqTwvZGl2PjxkaXYgY2xhc3M9Im10eHQiPtiq2YLYr9ixINiq2LHYs9mE2Ycg2YTZgCBDaGF0R1BUINmI2KrYsdiz2YQg2YXYudmHINin2YTYo9i02YrYp9ihINin2YTZhNmKINiq2KjZitmH2Kcg2YHZiiDYp9mE2LXZiNix2KnYjCDZhdir2YQg2KfZhNi12YjYsSDYp9mE2YTZiiDYuNmH2LHYqiDZhdmGINmF2YLYt9i52YMuPC9kaXY+PC9kaXY+CiAgPGJ1dHRvbiBpZD0idGhCYXNpY0RvbmUiPtiq2YU8L2J1dHRvbj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9InRoQmFzaWNCYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0ic1RoUHJvTmVlZCI+CiAgPGRpdiBjbGFzcz0iaGVybyIgYXJpYS1oaWRkZW49InRydWUiPuKcqDwvZGl2PgogIDxoMSBzdHlsZT0iZm9udC1zaXplOjEuOHJlbSI+2KfZhNi12YjYsdipINin2YTYp9it2KrYsdin2YHZitipPC9oMT4KICA8ZGl2IGlkPSJ0aFByb0lkZWEiIGNsYXNzPSJtbm90ZSIgc3R5bGU9IndpZHRoOjEwMCU7dGV4dC1hbGlnbjpzdGFydDtmb250LXdlaWdodDo3MDAiPjwvZGl2PgogIDxkaXYgY2xhc3M9Im5lZWRzIiBzdHlsZT0id2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O21hcmdpbi1ib3R0b206MjBweCI+PGRpdiBjbGFzcz0ibmVlZHNUIj7Yqtit2KrYp9isPC9kaXY+PGRpdiBjbGFzcz0ibXR4dCI+MS0g2LXZiNix2Kkg2YTYtNiu2LXZitiq2YM8L2Rpdj48ZGl2IGNsYXNzPSJtdHh0Ij4yLSDYtdmI2LHYqSDZhNmE2YXZg9in2YY8L2Rpdj48L2Rpdj4KICA8YnV0dG9uIGlkPSJ0aFByb05lZWRHbyI+2YXZiNin2YHZgjwvYnV0dG9uPgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0idGhQcm9OZWVkQmFjayI+2LHYrNmI2Lk8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InNUaFBybyI+CiAgPGgxIHN0eWxlPSJmb250LXNpemU6MS44cmVtIj7Zhti12YjYtSDYp9mE2LXZiNix2Kkg2KfZhNin2K3Yqtix2KfZgdmK2Kk8L2gxPgogIDxwPtin2LbYuti3IMKr2YbYs9iuwrsg2LnZhNmJINin2YTZhti1INin2YTZhNmKINiq2KjZitmHINmI2KPYsdiz2YTZhyDZhNmAIENoYXRHUFQg2YXYuSDYtdmI2LHZgy4g2KfZhNmG2LXZiNi1INmF2K7ZgdmK2KnYjCDYqtmG2LPYrtmH2Kcg2YHZgti3LiDYp9mE2YPZhNin2YUg2KfZhNmE2Yog2KjZitmGIFsgXSDYudiv2ZHZhNmHINio2LnYryDYp9mE2YTYtdmCLjwvcD4KICA8ZGl2IGlkPSJ0aFByb0xpc3QiIHN0eWxlPSJ3aWR0aDoxMDAlIj48L2Rpdj4KICA8YnV0dG9uIGlkPSJ0aFByb0RvbmUiPtiq2YU8L2J1dHRvbj4KICA8YnV0dG9uIGNsYXNzPSJnaG9zdCIgaWQ9InRoUHJvQmFjayI+2LHYrNmI2Lk8L2J1dHRvbj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9InNjcmVlbiIgaWQ9InNUaEFwcHMiPgogIDxkaXYgY2xhc3M9Imhlcm8iIGFyaWEtaGlkZGVuPSJ0cnVlIj7wn5ug77iPPC9kaXY+CiAgPGgxIHN0eWxlPSJmb250LXNpemU6MS44cmVtIj7YqNmG2LPZiNmKINi12YjYsdiq2YMg2KjYo9mC2LXZiSDYp9mE2YLYr9ix2KfYqjwvaDE+CiAgPHA+2KjYp9mE2KjYr9in2YrYqdiMINmH2YQg2LnZhtiv2YMg2YfYp9mE2KrYt9io2YrZgtin2KrYnyDYudmE2ZHZhSDYudmE2Ykg2YPZhCDZiNin2K3YryDYudmG2K/Zgy4g2YXYpyDYudmG2K/ZgyDZiNin2K3Yr9ifINit2YXZkdmE2Ycg2KPZiNmEINmI2KjYudiv2YrZhiDYudmE2ZHZhSDYudmE2YrZhy48L3A+CiAgPGRpdiBpZD0idGhBcHBzIj48L2Rpdj4KICA8YnV0dG9uIGlkPSJ0aEFwcHNHbyIgZGlzYWJsZWQ+2KfZhNiq2KfZhNmKPC9idXR0b24+CiAgPGJ1dHRvbiBjbGFzcz0iZ2hvc3QiIGlkPSJ0aEFwcHNCYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8c2VjdGlvbiBjbGFzcz0ic2NyZWVuIiBpZD0ic1RoIj4KICA8ZGl2IGlkPSJ0aENvdW50IiBzdHlsZT0id2lkdGg6MTAwJTt0ZXh0LWFsaWduOnN0YXJ0O2ZvbnQtd2VpZ2h0OjcwMDttYXJnaW4tYm90dG9tOjhweCI+PC9kaXY+CiAgPGRpdiBjbGFzcz0iaGVybyIgaWQ9InRoSWNvbiIgYXJpYS1oaWRkZW49InRydWUiPjwvZGl2PgogIDxoMSBpZD0idGhUaXRsZSIgc3R5bGU9ImZvbnQtc2l6ZToxLjhyZW0iPjwvaDE+CiAgPHAgaWQ9InRoVGV4dCI+PC9wPgogIDxkaXYgaWQ9InRoUGFydCIgY2xhc3M9Im1ub3RlIiBzdHlsZT0iZGlzcGxheTpub25lO3dpZHRoOjEwMCU7dGV4dC1hbGlnbjpzdGFydDtmb250LXdlaWdodDo3MDA7bWFyZ2luLWJvdHRvbToxOHB4Ij48L2Rpdj4KICA8ZGl2IGNsYXNzPSJ0YWJzIiBpZD0idGhDaG9pY2VzIiBzdHlsZT0iZGlzcGxheTpub25lIj48L2Rpdj4KICA8aW5wdXQgY2xhc3M9ImZpZWxkIiBpZD0idGhJbnB1dCIgbWF4bGVuZ3RoPSI0MCIgc3R5bGU9ImRpc3BsYXk6bm9uZTttYXJnaW46MCAwIDE0cHg7dGV4dC1hbGlnbjpzdGFydCIgYXJpYS1sYWJlbD0i2KfZhNmD2YTYp9mFINin2YTZhNmKINmK2LfZhNi5INi52YTZiSDYp9mE2LXZiNix2KkiIHBsYWNlaG9sZGVyPSLYp9mD2KrYqCDYp9mE2YPZhNin2YUg2YfZhtinIj4KICA8ZGl2IGlkPSJ0aENhcmQiIHN0eWxlPSJkaXNwbGF5Om5vbmU7d2lkdGg6MTAwJSI+CiAgICA8cHJlIGlkPSJ0aFByb21wdCIgZGlyPSJsdHIiPjwvcHJlPgogICAgPGRpdiBjbGFzcz0iYW5zIiBzdHlsZT0ibWFyZ2luLXRvcDoxMnB4Ij48YnV0dG9uIHR5cGU9ImJ1dHRvbiIgaWQ9InRoQ29weSIgc3R5bGU9Im1hcmdpbjowIj7Zhtiz2K48L2J1dHRvbj48L2Rpdj4KICA8L2Rpdj4KICA8YnV0dG9uIGlkPSJ0aEhvbWVCdG4iIHR5cGU9ImJ1dHRvbiIgc3R5bGU9ImRpc3BsYXk6bm9uZTttYXJnaW4tdG9wOjEycHgiPvCfj6Ag2KfZhNix2KzZiNi5INmE2YTYqNiv2KfZitipPC9idXR0b24+CiAgPGJ1dHRvbiBpZD0idGhEb25lQnRuIiB0eXBlPSJidXR0b24iPtin2YHYqtitINin2YTYo9mB2YPYp9ixINin2YTZhdmG2YHYsNipPC9idXR0b24+CiAgPGJ1dHRvbiBpZD0idGhHbyI+2KrZhTwvYnV0dG9uPgogIDxidXR0b24gY2xhc3M9Imdob3N0IiBpZD0idGhCYWNrIj7Ysdis2YjYuTwvYnV0dG9uPgo8L3NlY3Rpb24+Cgo8YnV0dG9uIHR5cGU9ImJ1dHRvbiIgaWQ9InNuZEJ0biIgYXJpYS1sYWJlbD0i2KfZhNi12YjYqiIgYXJpYS1wcmVzc2VkPSJ0cnVlIj7wn5SKPC9idXR0b24+Cgo8c3ZnIGlkPSJ0cmFpbCIgYXJpYS1oaWRkZW49InRydWUiPjxwb2x5bGluZSBpZD0idHJhaWxMaW5lIj48L3BvbHlsaW5lPjwvc3ZnPgoKPGRpdiBpZD0icGluUG9wIiBzdHlsZT0iZGlzcGxheTpub25lIj4KICA8dGV4dGFyZWEgY2xhc3M9ImZpZWxkIiBpZD0icGluVGV4dCIgYXJpYS1sYWJlbD0i2KfZhNin2K3YqtmK2KfYrCIgcGxhY2Vob2xkZXI9ItmI2LQg2KrYrdiq2KfYrNifIiBzdHlsZT0ibWFyZ2luOjAgMCA4cHg7bWluLWhlaWdodDo2NHB4Ij48L3RleHRhcmVhPgogIDxkaXYgc3R5bGU9ImRpc3BsYXk6ZmxleDtnYXA6OHB4Ij48YnV0dG9uIHR5cGU9ImJ1dHRvbiIgaWQ9InBpblNhdmUiPtit2YHYuDwvYnV0dG9uPjxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0iZ2hvc3QiIGlkPSJwaW5EZWwiPtit2LDZgTwvYnV0dG9uPjwvZGl2Pgo8L2Rpdj4KCjxkaXYgaWQ9ImluZm9TaGVldCIgcm9sZT0iZGlhbG9nIiBhcmlhLW1vZGFsPSJ0cnVlIiBhcmlhLWxhYmVsbGVkYnk9ImluZm9UIj4KICA8ZGl2IGNsYXNzPSJzaGVldCI+CiAgICA8aDIgaWQ9ImluZm9UIj48L2gyPgogICAgPGRpdiBjbGFzcz0ibGJsIj7ZhdinINmH2Yg8L2Rpdj4KICAgIDxwIGlkPSJpbmZvRCI+PC9wPgogICAgPGRpdiBjbGFzcz0ibGJsIj7Yp9mE2K3ZhDwvZGl2PgogICAgPGRpdiBjbGFzcz0ic29sIj48cCBpZD0iaW5mb1MiPjwvcD48L2Rpdj4KICAgIDxkaXYgaWQ9ImluZm9BY3RzIj48L2Rpdj4KICA8L2Rpdj4KPC9kaXY+Cgo8c2NyaXB0Pgpjb25zdCAkPWlkPT5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7CmxldCBpbnRyb1NlZW49ZmFsc2U7CmNvbnN0IHNob3c9aWQ9PntpZihpZD09PSdzNCcmJiFpbnRyb1NlZW4pe3NldERlY2soU0NFTkVTLCfYp9io2K/YoyDYp9mE2KzYstihINin2YTYo9mI2YQnLGVudGVyUGFydCxkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc2NyZWVuLm9uJykuaWQpO2lkPSdzSW50cm8nfWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5zY3JlZW4nKS5mb3JFYWNoKHM9PnMuY2xhc3NMaXN0LnRvZ2dsZSgnb24nLHMuaWQ9PT1pZCkpO3dpbmRvdy5zY3JvbGxUbygwLDApfTsKY29uc3QgU0NFTkVTPVsKICBbJ/CfjqwnLCfZgdmK2K/ZitmI2YMg2LnZhNmJINij2KzYstin2KEnLCfZg9mEINmF2LPYqti32YrZhCDYrNiy2KEg2YXZhiDYp9mE2YHZitiv2YrZiCDZhdiv2KrZhyAzMCDYq9in2YbZitipLiDYqtix2YPYsiDYudmE2Ykg2KzYstihINmI2KfYrdiv2Iwg2YHZhdinINiq2KrZiNmHINmB2Yog2KfZhNmB2YrYr9mK2Ygg2YPZhNmHLiddLAogIFsn4pyoJywn2K3Yr9ivINin2YTYpdit2LPYp9izJywn2KfYqNiv2KMg2KjYs9mF2Kk6INiq2LTZiNmK2YLYjCDYrdmF2KfYs9iMINmB2LbZiNmEINij2Ygg2KfYs9iq2YPYtNin2YEuINiz2YXYqtmK2YYg2KjZg9mEINis2LLYoSDYqtiu2YTZiiDYp9mE2YXYtNin2YfYryDZitit2LMuJ10sCiAgWyfwn5OdJywn2KfZg9iq2Kgg2KfZhNit2K/YqycsJ9in2YPYqtioINmI2LQg2YrYtdmK2LHYjCDZiNmF2YYg2LLYsSDCq9in2YTYrdiv2KvCuyDYudi32ZAg2KfZhNis2LLYoSDYudmG2YjYp9mGINmC2LXZitixINmK2LDZg9ix2YMg2KjZgdmD2LHYqtmHLiddLAogIFsn4pyC77iPJywn2KrYrtmK2ZHZhCDYp9mE2YXZiNmG2KrYp9isJywn2KfYtNiu2Lcg2LnZhNmJINin2YTZg9mE2KfZhSDZiNin2YPYqtioINmD2YrZgSDZiti32YTYudiMINmI2K3YtyDwn5OMINi52YTZiSDYp9mE2LTZiiDYp9mE2YTZiiDYqtit2KrYp9is2Ycg2LnYtNin2YYg2YXYpyDYqtmG2LPYp9mHINmI2YLYqiDYp9mE2KrYtdmI2YrYsS4nXSwKICBbJ+KtkCcsJ9i22YrZgSDYp9mE2YXZhdmK2LLYp9iqJywn2KzZh9mR2LIg2LTYsdin2YrYtyDZhdmF2YrYstin2KrZgyDZhdix2Kkg2YjYrdiv2KnYjCDZiNin2LPYrdio2YfYpyDYqNmK2YYg2KfZhNmD2YTYp9mFINmI2YLYqiDZhdinINiq2KjZii4nXSwKICBbJ/CflJcnLCfYp9ix2KjYtyDZiNmD2YXZkdmEJywn2KjYudivIMKr2KfZhtiq2YfYp9ihwrsg2YrZhtmB2KrYrSDZhNmDINis2LLYoSDYrNiv2YrYry4g2YPZhdmR2YQgNCDYo9is2LLYp9ihINij2Ygg2KPZg9ir2LHYjCDZiNin2LHYqNi32YfYpyDZiNmK2LfZhNi5INmB2YrYr9mK2YjZgyDZhdix2KrYqC4nXQpdOwpsZXQgc2M9MCxkZWNrPVNDRU5FUyxlbmRMYWJlbD0nJyxvbkVuZD1udWxsLGJhY2tUbz0nczEnOwpmdW5jdGlvbiBzZXREZWNrKGxpc3QsbGFiZWwsZG9uZSxmcm9tKXtkZWNrPWxpc3Q7ZW5kTGFiZWw9bGFiZWw7b25FbmQ9ZG9uZTtiYWNrVG89ZnJvbTtzYz0wO2RyYXdTY2VuZSgpfQpjb25zdCBwbGF5PShsaXN0LGxhYmVsLHRhcmdldCk9PntzZXREZWNrKGxpc3QsbGFiZWwsKCk9PnNob3codGFyZ2V0KSxkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc2NyZWVuLm9uJykuaWQpO3Nob3coJ3NJbnRybycpfTsKZnVuY3Rpb24gZHJhd1NjZW5lKCl7CiAgY29uc3QgW2ljb24sdGl0bGUsdGV4dF09ZGVja1tzY107CiAgJCgnc2NJY29uJykudGV4dENvbnRlbnQ9aWNvbjskKCdzY1RpdGxlJykudGV4dENvbnRlbnQ9dGl0bGU7JCgnc2NUZXh0JykudGV4dENvbnRlbnQ9dGV4dDsKICAkKCdkb3RzJykuc3R5bGUuZGlzcGxheT1kZWNrLmxlbmd0aD4xPycnOidub25lJzsKICAkKCdkb3RzJykuaW5uZXJIVE1MPWRlY2subWFwKChfLGkpPT4nPGkgY2xhc3M9IicrKGk9PT1zYz8nb24nOicnKSsnIj48L2k+Jykuam9pbignJyk7CiAgY29uc3QgbGFzdD1zYz09PWRlY2subGVuZ3RoLTE7CiAgJCgnaW50cm9HbycpLnRleHRDb250ZW50PWxhc3Q/ZW5kTGFiZWw6J9in2YTYqtin2YTZiic7CiAgJCgnaW50cm9Ta2lwJykuc3R5bGUuZGlzcGxheT1zYz49MiYmIWxhc3Q/Jyc6J25vbmUnOwogIGNvbnN0IGVsPSQoJ3NjZW5lJyk7ZWwuY2xhc3NMaXN0LnJlbW92ZSgnZ28nKTt2b2lkIGVsLm9mZnNldFdpZHRoO2VsLmNsYXNzTGlzdC5hZGQoJ2dvJyk7Cn0KY29uc3QgZW50ZXJQYXJ0PSgpPT57aW50cm9TZWVuPXRydWU7c2hvdygnczQnKX07CiQoJ2ludHJvR28nKS5vbmNsaWNrPSgpPT57aWYoc2M8ZGVjay5sZW5ndGgtMSl7c2MrKztkcmF3U2NlbmUoKX1lbHNlIG9uRW5kKCl9OwokKCdpbnRyb0JhY2snKS5vbmNsaWNrPSgpPT57aWYoc2M+MCl7c2MtLTtkcmF3U2NlbmUoKX1lbHNlIHNob3coYmFja1RvKX07CiQoJ2ludHJvU2tpcCcpLm9uY2xpY2s9KCk9Pm9uRW5kKCk7CmxldCB2aWRLaW5kPSdzaG9ydCc7CmNvbnN0IHNlY049KCk9PnZpZEtpbmQ9PT0nc2hvcnQnPzEwOjMwOwpjb25zdCBtaW5OPSgpPT52aWRLaW5kPT09J3Nob3J0Jz8yOjQ7CmNvbnN0IGRpc3RpbmN0VGFncz1lbD0+bmV3IFNldChbLi4uZWwucXVlcnlTZWxlY3RvckFsbCgnLmNoaXAnKV0ubWFwKHg9PnguZGF0YXNldC50YWcpLmZpbHRlcihCb29sZWFuKSkuc2l6ZTsKZnVuY3Rpb24gYXBwbHlLaW5kKCl7CiAgY29uc3Qgcz1zZWNOKCk7CiAgdHJ5e1NDRU5FUy5mb3JFYWNoKHg9PntpZih4WzFdPT09J9mB2YrYr9mK2YjZgyDYudmE2Ykg2KPYrNiy2KfYoScpeFsyXT0n2YPZhCDZhdiz2KrYt9mK2YQg2KzYstihINmF2YYg2KfZhNmB2YrYr9mK2Ygg2YXYr9iq2YcgJytzKycg2KvZiNin2YbZii4g2KrYsdmD2LIg2LnZhNmJINis2LLYoSDZiNin2K3Yr9iMINmB2YXYpyDYqtiq2YjZhyDZgdmKINin2YTZgdmK2K/ZitmIINmD2YTZhy4nfSl9Y2F0Y2goXyl7fQogIGNvbnN0IGg9ZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3BhbmVUIC5oaW50Jyk7aWYoaCloLnRleHRDb250ZW50PSfYp9i22LrYtyDYudmE2Ykg2KfZhNmD2YTZhdipINin2YTZhNmKINio2LnYr9mH2Kcg2YrYqNiv2KMg2KrZiNmC2YrYqtiMINmI2KfZg9iq2Kgg2KfZhNir2KfZhtmK2KkgKDAg2KXZhNmJICcrcysnKS4g2KfYtti62Lcg2LnZhNmJINij2Yog2KrZiNmC2YrYqiDZhNiq2LnYr9mK2YTZhy4nOwogIGNvbnN0IHA9ZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3M1IHAnKTtpZihwKXAudGV4dENvbnRlbnQ9J9mH2YQg2KrYqtmI2YLYuSDYpdmG2YfYpyDYqtin2K7YsCAnK3MrJyDYq9mI2KfZhtmKINmF2YYg2KfZhNmB2YrYr9mK2YjYnyc7CiAgY29uc3QgeT0kKCdhWWVzJyk7aWYoeSl5LnRleHRDb250ZW50PSfZhti52YXYjCAnK3MrJyDYq9mI2KfZhtmKJzsKICAkKCdlZDQnKS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCfZhdiz2KrYt9mK2YQgJytzKycg2KvZiNin2YbZiicpOwogIGlmKHR5cGVvZiBkcmF3UmVjdHM9PT0nZnVuY3Rpb24nKWRyYXdSZWN0cygpOwp9CiQoJ3N0YXJ0Jykub25jbGljaz0oKT0+e25ld1Byb2plY3QoKTtzaG93KCdzVmlkJyl9OwokKCd2aWRTaG9ydCcpLm9uY2xpY2s9KCk9PntjaG9vc2VLaW5kKCdzaG9ydCcpO3Nob3coJ3MyJyl9OwokKCd2aWRMb25nJykub25jbGljaz0oKT0+e2Nob29zZUtpbmQoJ2xvbmcnKTtzaG93KCdzMicpfTsKJCgndmlkQmFjaycpLm9uY2xpY2s9KCk9PnNob3coJ3MxJyk7CiQoJ25leHQnKS5vbmNsaWNrPSgpPT5zaG93KCdzSGF2ZScpOwokKCdiYWNrMScpLm9uY2xpY2s9KCk9PnNob3coJ3NWaWQnKTsKJCgnYmFjazInKS5vbmNsaWNrPSgpPT5zaG93KCdzS2luZCcpOwokKCdiYWNrMycpLm9uY2xpY2s9KCk9PntjbG9zZVBvcCgpO3Nob3coaWRlYVNjcmVlbil9OwokKCdpZGVhQnRuJykub25jbGljaz0oKT0+e2NvbnN0IGM9JCgnY2hvc2VuJyksb3Blbj1jLnN0eWxlLmRpc3BsYXk9PT0nbm9uZSc7Yy5zdHlsZS5kaXNwbGF5PW9wZW4/J2Jsb2NrJzonbm9uZSc7JCgnaWRlYUJ0bicpLnNldEF0dHJpYnV0ZSgnYXJpYS1leHBhbmRlZCcsU3RyaW5nKG9wZW4pKX07Cgpjb25zdCBDT1JFPVsn2KrYtNmI2YrZgicsJ9it2YXYp9izJywn2YHYttmI2YQnLCfYp9iz2KrZg9i02KfZgSddOwpjb25zdCBUQUdTPVsuLi5DT1JFLCfZg9mI2YXZitiv2YrYpyddOwpjb25zdCBjb3JlTj10PT5DT1JFLmZpbHRlcih4PT50Lmhhcyh4KSkubGVuZ3RoOwpjb25zdCBJTkZPPXsKICAn2KfYs9iq2YPYtNin2YEnOnt0OifYp9mE2KfYs9iq2YPYtNin2YEnLAogICAgZDon2YfZiCDYtNi52YjYsSDZitmG2KrYp9ioINin2YTZhdiz2KrYrtiv2YUg2LnZhtivINix2KTZitipINij2LTZitin2KEg2KzYr9mK2K/YqSDZhNmFINmK2LPYqNmCINmE2Ycg2YXYtNin2YfYr9iq2YfYpyDYo9mIINil2K/Ysdin2YPZh9inLicsCiAgICBzOifYp9i52LHYtiDZhNmE2YXYs9iq2K7Yr9mFINij2LTZitin2KEg2KzYr9mK2K/YqSDYqtiq2LfZhNioINmF2YbZhyDYp9mE2KrZgdmD2YrYsSDZiNin2YTYpdiv2LHYp9mD2Iwg2YjYqtiq2LbZhdmGINmG2YjYudmL2Kcg2YXZhiDYp9mE2YXYrtin2LfYsdipLiDZiNin2YTYo9mH2YUg2YfZiCDYpdi52K/Yp9ivINmF2YLYr9mF2KfYqiDZiNiq2YXZh9mK2K/Yp9iqINmE2YTYtNmK2KEg2KfZhNij2LPYp9iz2Yog2YLYqNmEINi52LHYttmH2Iwg2KjYrdmK2Ksg2YTYpyDYqtmD2LTZgSDYudmG2Ycg2KjYtNmD2YQg2YXYqNin2LTYsdiMINio2YQg2KrYrNi52YQg2KfZhNmF2LPYqtiu2K/ZhSDZitmD2KrYtNmBINmI2KzZiNiv2Ycg2KrYr9ix2YrYrNmK2YvYpy4nfSwKICAn2KrYtNmI2YrZgic6e3Q6J9in2YTYqti02YjZitmCJywKICAgIGQ6J9mH2Ygg2LTYudmI2LEg2YrZhtiq2KfYqCDYp9mE2YXYs9iq2K7Yr9mFINi52YbYr9mF2Kcg2YrYudmE2YUg2KPZhtmHINiz2YrYrdi12YQg2LnZhNmJINmF2YPYp9mB2KPYqSDYo9mIINi02YrYoSDYpdmK2KzYp9io2Yog2YHZiiDYp9mE2YXYs9iq2YLYqNmE2Iwg2YTZg9mG2Ycg2YTYpyDZiti52LHZgSDYrdis2YUg2YfYsNmHINin2YTZhdmD2KfZgdij2Kkg2KPZiCDZgtmK2YXYqtmH2KcuJywKICAgIHM6J9in2KzYudmEINin2YTZhdi02KfZh9ivINmK2K/YsdmDINio2LTZg9mEINmI2KfYttitINij2YYg2YfZhtin2YMg2KzYp9im2LLYqSDYo9mIINmF2YPYp9mB2KPYqSDYqtmG2KrYuNix2Ycg2KjYudivINmF2K/YqSDYstmF2YbZitipINmF2K3Yr9iv2KnYjCDZhdi5INil2KjZgtin2KEg2YLZitmF2KrZh9inINij2Ygg2K3YrNmF2YfYpyDZhdis2YfZiNmE2YvYpyDYrdiq2Ykg2YTYrdi42Kkg2KfZhNit2LXZiNmEINi52YTZitmH2KcuJ30sCiAgJ9it2YXYp9izJzp7dDon2KfZhNit2YXYp9izJywKICAgIGQ6J9mK2YbYtNijINin2YTYrdmF2KfYsyDYudmG2K/ZhdinINiq2YPZiNmGINmH2YbYp9mDINmF2YPYp9mB2KPYqSDZhdik2YPYr9ipINmK2YbYqti42LHZh9inINin2YTZhdiz2KrYrtiv2YXYjCDZhNmD2YYg2KfZhNmI2LXZiNmEINil2YTZitmH2Kcg2YrYqti32YTYqCDYp9is2KrZitin2LIg2KrYrdiv2Y3ZkSDYtdi52Kgg2YrYqti32YTYqCDYrNmH2K/Zi9inINmD2KjZitix2YvYpyDZiNmF2KrZiNin2LXZhNmL2Kcg2K/ZiNmGINin2YbZgti32KfYuS4nLAogICAgczon2KfYrNi52YQg2KfZhNmF2LTYp9mH2K8g2LnZhNmJINiv2LHYp9mK2Kkg2YjYp9i22K3YqSDYqNin2YTYrNin2KbYstipINmI2KfZhNiq2K3Yr9mKINin2YTZhdi32YTZiNioINmE2YTZiNi12YjZhCDYpdmE2YrZh9in2Iwg2KvZhSDYp9is2LnZhCDYp9mE2YjYtdmI2YQg2KXZhNmJINin2YTYrNin2KbYstipINmK2KrYt9mE2Kgg2K7ZiNi2INiq2KzYsdio2Kkg2LXYudio2Kkg2YjZhdiz2KrZhdix2KkuJ30sCiAgJ9mB2LbZiNmEJzp7dDon2KfZhNmB2LbZiNmEJywKICAgIGQ6J9mK2YbYtNijINin2YTZgdi22YjZhCDYudmG2K/ZhdinINmK2K3Yr9irINi02YrYoSDYutmK2LEg2YXYo9mE2YjZgSDZitiu2KfZhNmBINiq2YjZgti52KfYqiDYp9mE2YXYs9iq2K7Yr9mF2Iwg2KPZiCDYudmG2K/ZhdinINmK2YjYp9is2Ycg2K3Yr9ir2YvYpyDYutmK2LEg2LfYqNmK2LnZiiDZitiv2YHYudmHINil2YTZiSDYp9mE2LHYutio2Kkg2YHZiiDZhdi52LHZgdipINmF2Kcg2LPZitit2K/YqyDYqNi52K8g2LDZhNmDLicsCiAgICBzOifYp9i12YbYuSDYo9it2K/Yp9ir2YvYpyDYqtiu2KfZhNmBINiq2YjZgti52KfYqiDYp9mE2YXYs9iq2K7Yr9mF2Iwg2YjYqtiq2LbZhdmGINij2YXZiNix2YvYpyDYutmK2LEg2YXYo9mE2YjZgdip2Iwg2YXYuSDYpdi22KfZgdipINiq2YHYsdi52KfYqiDZiNij2K3Yr9in2Ksg2YXYtNin2KjZh9ipINiq2K3Yp9mB2Lgg2LnZhNmJINix2LrYqNiq2Ycg2YHZiiDYp9mE2KfZg9iq2LTYp9mBINmI2YXYudix2YHYqSDYp9mE2YbYqtin2KbYrC4nfSwKICAn2YPZiNmF2YrYr9mK2KcnOnt0OifYp9mE2YPZiNmF2YrYr9mK2KcnLAogICAgZDon2YfZiiDYtNi52YjYsSDYqNin2YTYttit2YMg2YjYp9mE2K7ZgdipINmK2YbYqtin2Kgg2KfZhNmF2LTYp9mH2K8g2LnZhtiv2YXYpyDZitix2Ykg2YXZiNmC2YHZi9inINij2Ygg2KrYtdix2YHZi9inINi62YrYsSDZhdiq2YjZgti5INij2Ygg2YXYqNin2YTYutmL2Kcg2YHZitmHINio2LTZg9mEINi32LHZitmBLicsCiAgICBzOifYo9i22YEg2YXZiNin2YLZgSDYt9ix2YrZgdipINij2Ygg2YXZgdin2LHZgtin2Kog2KPZiCDYsdiv2YjYryDZgdi52YQg2YXYqNin2YTYuiDZgdmK2YfYpyDZgdmKINmI2YLYqiDYutmK2LEg2YXYqtmI2YLYudiMINmI2KfYrtiq2LEg2KfZhNiq2YjZgtmK2Kog2KfZhNmF2YbYp9iz2Kgg2YTZhNi22K3Zg9ip2Iwg2YjYrtmE2ZHZh9inINiq2K7Yr9mFINmB2YPYsdipINin2YTZgdmK2K/ZitmIINio2K/ZhCDZhdinINiq2YLYt9i5INiq2K/ZgdmC2YcuJ30sCiAgJ9iv2KfZgdi5INin2YTYqtmF2YrZkdiyJzp7dDon2K/Yp9mB2Lkg2KfZhNiq2YXZitmR2LInLAogICAgZDon2YfZiCDYsdi62KjYqSDYp9mE2YXYs9iq2K7Yr9mFINmB2Yog2KfZhdiq2YTYp9mDINi02YrYoSDZitis2LnZhNmHINmF2K7YqtmE2YHZi9inINi52YYg2KfZhNii2K7YsdmK2YbYjCDZiNmK2YXZhtit2Ycg2LTYudmI2LHZi9inINio2KfZhNiq2YHYsdmR2K8g2YjYp9mE2KrZhdmK2ZHYsi4nLAogICAgczon2KfYqNiq2YPYsSDYudmG2LXYsdmL2Kcg2K7Yp9i12YvYpyDZitmF2YrYstmDINi52YYg2KfZhNii2K7YsdmK2YYg2YjZitmD2YjZhiDYrdin2LbYsdmL2Kcg2K/Yp9iu2YQg2KfZhNmB2YrYr9mK2YjYjCDYqNit2YrYqyDZiti12KjYrSDYrNiy2KHZi9inINmF2YYg2YfZiNmK2KrZgyDZiNij2LPZhNmI2KjZgyDYp9mE2YXZhdmK2LIg2KfZhNiw2Yog2YrYqti52LHZgSDYudmE2YrZhyDYp9mE2YXYtNin2YfYry4nfQp9OwpsZXQgaW5mb0Zyb209bnVsbDsKZnVuY3Rpb24gY2xvc2VJbmZvKCl7CiAgJCgnaW5mb1NoZWV0JykuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpOwogIGlmKGluZm9Gcm9tJiZkb2N1bWVudC5jb250YWlucyhpbmZvRnJvbSkpe3RyeXtpbmZvRnJvbS5mb2N1cyh7cHJldmVudFNjcm9sbDp0cnVlfSl9Y2F0Y2goXyl7fX0KICBpbmZvRnJvbT1udWxsOwp9CmZ1bmN0aW9uIHNob3dJbmZvKG5hbWUsYWN0cyl7CiAgY29uc3QgZD1JTkZPW25hbWVdO2lmKCFkKXJldHVybjsKICBpbmZvRnJvbT1kb2N1bWVudC5hY3RpdmVFbGVtZW50OwogICQoJ2luZm9UJykudGV4dENvbnRlbnQ9ZC50OyQoJ2luZm9EJykudGV4dENvbnRlbnQ9ZC5kOyQoJ2luZm9TJykudGV4dENvbnRlbnQ9ZC5zOwogIGNvbnN0IGJveD0kKCdpbmZvQWN0cycpO2JveC50ZXh0Q29udGVudD0nJzsKICBjb25zdCBtaz0obGFiZWwsY2xzLGZuKT0+e2NvbnN0IGI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7Yi50eXBlPSdidXR0b24nO2IudGV4dENvbnRlbnQ9bGFiZWw7aWYoY2xzKWIuY2xhc3NOYW1lPWNscztiLm9uY2xpY2s9KCk9PntjbG9zZUluZm8oKTtpZihmbilmbigpfTtib3guYXBwZW5kQ2hpbGQoYil9OwogIGlmKGFjdHMmJmFjdHMuYWRkKW1rKCfYo9i22YHZhyDZhNmB2YPYsdiq2YonLCcnLGFjdHMuYWRkKTsKICBpZihhY3RzJiZhY3RzLnJlbW92ZSltaygn2KXYstin2YTYqSDYp9mE2LTYsdmK2LcnLCdnaG9zdCcsYWN0cy5yZW1vdmUpOwogIG1rKCfYpdi62YTYp9mCJywnZ2hvc3QnKTsKICAkKCdpbmZvU2hlZXQnKS5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7CiAgYm94LnF1ZXJ5U2VsZWN0b3IoJ2J1dHRvbicpLmZvY3VzKHtwcmV2ZW50U2Nyb2xsOnRydWV9KTsKfQokKCdpbmZvU2hlZXQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZT0+e2lmKGUudGFyZ2V0PT09JCgnaW5mb1NoZWV0JykpY2xvc2VJbmZvKCl9KTsKZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsZT0+e2lmKGUua2V5PT09J0VzY2FwZScmJiQoJ2luZm9TaGVldCcpLmNsYXNzTGlzdC5jb250YWlucygnb3BlbicpKWNsb3NlSW5mbygpfSk7CmNvbnN0IGlkZWFzPVtdLGNhcmRzPVtdOwpsZXQgYmVzdD0tMTsKY29uc3QgbGlzdD0kKCdpZGVhcycpLGdvPSQoJ2dvMycpLGhpbnQ9JCgnaGludDMnKTsKCi8vINmI2YLYqiDYp9mE2KjZgtin2KEg2K/Yp9iu2YQg2YPZhCDZhdiz2KrYt9mK2YQg2YHZg9ix2Kk6INmK2KjYr9ijINio2KfZhNi22LrYtyDYudmE2YrZhyDZiNmK2KrZiNmC2YEg2KjYp9mE2LbYuti3INiu2KfYsdis2YcKbGV0IGFjdGl2ZUlkZWE9bnVsbDsKZnVuY3Rpb24gc3RvcElkZWFUaW1lcigpewogIGlmKCFhY3RpdmVJZGVhKXJldHVybjsKICBpZihhY3RpdmVJZGVhLnQwKXthY3RpdmVJZGVhLm1zKz1EYXRlLm5vdygpLWFjdGl2ZUlkZWEudDA7YWN0aXZlSWRlYS50MD0wfQogIGFjdGl2ZUlkZWE9bnVsbDtzdWdnZXN0KCk7Cn0KZnVuY3Rpb24gc3RhcnRJZGVhVGltZXIoaSl7CiAgaWYoYWN0aXZlSWRlYT09PWkpcmV0dXJuOwogIHN0b3BJZGVhVGltZXIoKTsKICBhY3RpdmVJZGVhPWk7aS50MD1EYXRlLm5vdygpOwp9CmZ1bmN0aW9uIGlkZWFPZihlbCl7CiAgY29uc3QgYz1lbCYmZWwuY2xvc2VzdD9lbC5jbG9zZXN0KCcjaWRlYXMgLmlkZWEnKTpudWxsOwogIGlmKCFjfHwoZWwuY2xvc2VzdCgnLnBpY2ssLnN0cmlrZU92JykpfHxjLmNsYXNzTGlzdC5jb250YWlucygnc3RydWNrJykpcmV0dXJuIG51bGw7CiAgcmV0dXJuIGlkZWFzLmZpbmQoaT0+aS5jYXJkPT09Yyl8fG51bGw7Cn0KZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLGU9Pntjb25zdCBpPWlkZWFPZihlLnRhcmdldCk7aWYoaSlzdGFydElkZWFUaW1lcihpKTtlbHNlIHN0b3BJZGVhVGltZXIoKX0sdHJ1ZSk7CmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2ZvY3VzaW4nLGU9Pntjb25zdCBpPWlkZWFPZihlLnRhcmdldCk7aWYoaSlzdGFydElkZWFUaW1lcihpKTtlbHNlIHN0b3BJZGVhVGltZXIoKX0pOwpkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd2aXNpYmlsaXR5Y2hhbmdlJywoKT0+e2lmKGRvY3VtZW50LmhpZGRlbilzdG9wSWRlYVRpbWVyKCl9KTsKYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLHN0b3BJZGVhVGltZXIpOwovLyDYp9mC2KrYsdin2K0g2LXYp9mF2Kog2YTZhNmB2YPYsdipINin2YTYo9mC2YjZiTog2KPYt9mI2YQg2YjZgtiqICsg2KPZg9ir2LEg2KPYtNix2LfYqSDZhdi02KfYudixICjYqNiv2YjZhiDYp9iu2KrZitin2LEg2KrZhNmC2KfYptmKINmI2KjYr9mI2YYg2LTYsditKQpmdW5jdGlvbiBzdWdnZXN0KCl7CiAgY2FyZHMuZm9yRWFjaCh4PT57eC5jbGFzc0xpc3QucmVtb3ZlKCdzdWcnKTtjb25zdCB0PXgucXVlcnlTZWxlY3RvcignLnN1Z1RhZycpO2lmKHQpdC5yZW1vdmUoKX0pOwogIGNvbnN0IGFjdD1pZGVhcy5maWx0ZXIoaT0+IWkuc3RydWNrKTsKICBpZihhY3QubGVuZ3RoPDJ8fGFjdC5zb21lKGk9PiFpLnRleHQoKXx8Y29yZU4oaS50YWdzKCkpPDQpKXJldHVybjsKICBjb25zdCBUPWFjdC5tYXAoaT0+aS50aW1lKCkpLEI9YWN0Lm1hcChpPT5pLmJhcnMoKSk7CiAgY29uc3QgbXQ9TWF0aC5tYXgoLi4uVCksbWI9TWF0aC5tYXgoLi4uQik7CiAgY29uc3QgUz1hY3QubWFwKChfLGspPT4obXQ/VFtrXS9tdDowKSsobWI/QltrXS9tYjowKSk7CiAgY29uc3Qgb3JkZXI9YWN0Lm1hcCgoXyxrKT0+aykuc29ydCgoYSxiKT0+U1tiXS1TW2FdfHxUW2JdLVRbYV18fEJbYl0tQlthXSk7CiAgY29uc3QgYT1vcmRlclswXSxiPW9yZGVyWzFdOwogIGlmKFNbYV0tU1tiXTwxZS05JiZUW2FdPT09VFtiXSYmQlthXT09PUJbYl0pcmV0dXJuOwogIGNvbnN0IGNhcmQ9YWN0W2FdLmNhcmQ7CiAgY2FyZC5jbGFzc0xpc3QuYWRkKCdzdWcnKTsKICBjb25zdCB0Zz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7dGcuY2xhc3NOYW1lPSdzdWdUYWcnO3RnLnRleHRDb250ZW50PSfirZAg2YXZgtiq2LHYrSDZhNmDJztjYXJkLmFwcGVuZENoaWxkKHRnKTsKfQpmdW5jdGlvbiBjaGVjaygpewogIHN1Z2dlc3QoKTsKICBjb25zdCBhY3Q9aWRlYXMuZmlsdGVyKGk9PiFpLnN0cnVjayk7CiAgY29uc3QgbGVmdD1hY3QuZmlsdGVyKGk9PiFpLnRleHQoKXx8Y29yZU4oaS50YWdzKCkpPDQpLmxlbmd0aDsKICBsZXQgbXNnPScnOwogIGlmKCFhY3QubGVuZ3RoKW1zZz0n2YPZhCDYo9mB2YPYp9ix2YMg2YXYtNi32YjYqNipLiDYp9iz2KrYsdis2Lkg2YjYrdiv2Kkg2KPZiCDYo9i22YEg2YHZg9ix2Kkg2KzYr9mK2K/YqS4nOwogIGVsc2UgaWYobGVmdD4wKW1zZz0n2KjYp9mC2YogJytsZWZ0Kycg2YXZhiDYp9mE2KPZgdmD2KfYsSDYqtit2KrYp9isINmG2LXZi9inINmI2YPZhCDYp9mE2LTYsdin2YrYtyDYp9mE2KPYsdio2LnYqS4nOwogIGVsc2UgaWYoYmVzdDwwKW1zZz0n2KfYrtiq2LEg2KPZgdi22YQg2YHZg9ix2KkuJzsKICBoaW50LnRleHRDb250ZW50PW1zZztnby5kaXNhYmxlZD0hIW1zZzsKfQpmdW5jdGlvbiByYW5nZUF0KHgseSl7CiAgaWYoZG9jdW1lbnQuY2FyZXRSYW5nZUZyb21Qb2ludClyZXR1cm4gZG9jdW1lbnQuY2FyZXRSYW5nZUZyb21Qb2ludCh4LHkpOwogIGlmKGRvY3VtZW50LmNhcmV0UG9zaXRpb25Gcm9tUG9pbnQpe2NvbnN0IHA9ZG9jdW1lbnQuY2FyZXRQb3NpdGlvbkZyb21Qb2ludCh4LHkpO2lmKCFwKXJldHVybiBudWxsO2NvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKTtyLnNldFN0YXJ0KHAub2Zmc2V0Tm9kZSxwLm9mZnNldCk7ci5jb2xsYXBzZSh0cnVlKTtyZXR1cm4gcn0KICByZXR1cm4gbnVsbDsKfQpmdW5jdGlvbiBkcmFnKGUsZWwsb25Ecm9wKXsKICBlLnByZXZlbnREZWZhdWx0KCk7CiAgY29uc3Qgc3g9ZS5jbGllbnRYLHN5PWUuY2xpZW50WTtsZXQgZz1udWxsLGx4PXN4LGx5PXN5OwogIGNvbnN0IG12PWV2PT57CiAgICBpZighZyYmTWF0aC5oeXBvdChldi5jbGllbnRYLXN4LGV2LmNsaWVudFktc3kpPjgpe2c9ZWwuY2xvbmVOb2RlKHRydWUpO2cuY2xhc3NOYW1lPSdjaGlwIGJhciBnaG9zdGJhcic7ZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChnKX0KICAgIGx4PWV2LmNsaWVudFg7bHk9ZXYuY2xpZW50WTsKICAgIGlmKGcpe2cuc3R5bGUubGVmdD1ldi5jbGllbnRYKydweCc7Zy5zdHlsZS50b3A9ZXYuY2xpZW50WSsncHgnfQogIH07CiAgY29uc3QgdXA9ZXY9PnsKICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJyxtdik7ZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJyx1cCk7ZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsdXApOwogICAgaWYoZylnLnJlbW92ZSgpOwogICAgaWYoZXYudHlwZSE9PSdwb2ludGVyY2FuY2VsJylvbkRyb3AoZXYsISFnKTtlbHNlIGlmKGcpb25Ecm9wKHtjbGllbnRYOmx4LGNsaWVudFk6bHl9LHRydWUpOwogIH07CiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLG12KTtkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLHVwKTtkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJyx1cCk7Cn0KCmZ1bmN0aW9uIG1ha2VJZGVhKHRpdGxlLG1heCxjaGFuZ2VkKXsKICBjb25zdCBjPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2MuY2xhc3NOYW1lPSdpZGVhJzsKICBjb25zdCBsPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2xhYmVsJyk7bC50ZXh0Q29udGVudD10aXRsZTsKICBjb25zdCBib3g9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7Ym94LmNsYXNzTmFtZT0nYm94JzsKICBjb25zdCBlZD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtlZC5jbGFzc05hbWU9J2VkaXRvcic7ZWQuY29udGVudEVkaXRhYmxlPSd0cnVlJzsKICBlZC5zZXRBdHRyaWJ1dGUoJ3JvbGUnLCd0ZXh0Ym94Jyk7ZWQuc2V0QXR0cmlidXRlKCdhcmlhLW11bHRpbGluZScsJ3RydWUnKTtlZC5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLHRpdGxlKTsKICBlZC5kYXRhc2V0LnBoPSfYp9mD2KrYqCDZgdmD2LHYqtmDINmH2YbYp+KApic7CiAgYm94LmFwcGVuZENoaWxkKGVkKTsKICBjb25zdCB0cmF5PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3RyYXkuY2xhc3NOYW1lPSdjaGlwcyc7CiAgY29uc3QgYmFycz17fTsKICBjb25zdCBpZGVhPXsKICAgIHRleHQ6KCk9Pntjb25zdCBrPWVkLmNsb25lTm9kZSh0cnVlKTtrLnF1ZXJ5U2VsZWN0b3JBbGwoJy5jaGlwJykuZm9yRWFjaCh4PT54LnJlbW92ZSgpKTtyZXR1cm4gay50ZXh0Q29udGVudC50cmltKCl9LAogICAgdGFnczooKT0+bmV3IFNldChbLi4uZWQucXVlcnlTZWxlY3RvckFsbCgnLmNoaXAnKV0ubWFwKHg9PnguZGF0YXNldC50YWcpKSwKICAgIGJhcnM6KCk9PmVkLnF1ZXJ5U2VsZWN0b3JBbGwoJy5jaGlwJykubGVuZ3RoLAogICAgaHRtbDooKT0+ZWQuaW5uZXJIVE1MLAogICAgc2V0SFRNTDp2PT57ZWQuaW5uZXJIVE1MPXY7c3luYygpfSwKICAgIG1zOjAsdDA6MCwKICAgIHRpbWU6KCk9PmlkZWEubXMrKGlkZWEudDA/RGF0ZS5ub3coKS1pZGVhLnQwOjApCiAgfTsKICBib3guZGF0YXNldC5pZGVhPScxJzsKICBjb25zdCBzeW5jPSgpPT57CiAgICBjb25zdCBuPWlkZWEuYmFycygpOwogICAgVEFHUy5mb3JFYWNoKG5tPT57Y29uc3QgYj1iYXJzW25tXSxvZmY9bj49bWF4O2IuY2xhc3NMaXN0LnRvZ2dsZSgnZG9uZScsb2ZmKTtiLmRpc2FibGVkPW9mZjtiLnRleHRDb250ZW50PW5tfSk7CiAgICBjaGFuZ2VkKCk7CiAgfTsKICBjb25zdCBpbkJveD0oeCx5KT0+e2NvbnN0IHI9Ym94LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO3JldHVybiB4Pj1yLmxlZnQmJng8PXIucmlnaHQmJnk+PXIudG9wJiZ5PD1yLmJvdHRvbX07CiAgZnVuY3Rpb24gcHV0KG5hbWUseCx5KXsKICAgIGlmKGlkZWEuYmFycygpPj1tYXgpcmV0dXJuOwogICAgY29uc3Qgcz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7cy5jbGFzc05hbWU9J2NoaXAgb24gYmFyJztzLmNvbnRlbnRFZGl0YWJsZT0nZmFsc2UnO3MuZGF0YXNldC50YWc9bmFtZTtzLnRleHRDb250ZW50PW5hbWU7CiAgICBsZXQgcj14PT1udWxsP251bGw6cmFuZ2VBdCh4LHkpOwogICAgaWYoIXJ8fCFlZC5jb250YWlucyhyLnN0YXJ0Q29udGFpbmVyKSl7cj1kb2N1bWVudC5jcmVhdGVSYW5nZSgpO3Iuc2V0U3RhcnQoZWQsMCk7ci5jb2xsYXBzZSh0cnVlKX0KICAgIGVsc2V7CiAgICAgIGNvbnN0IHBlPXIuc3RhcnRDb250YWluZXIubm9kZVR5cGU9PT0xP3Iuc3RhcnRDb250YWluZXI6ci5zdGFydENvbnRhaW5lci5wYXJlbnRFbGVtZW50OwogICAgICBjb25zdCBjaD1wZSYmcGUuY2xvc2VzdD9wZS5jbG9zZXN0KCcuY2hpcCcpOm51bGw7CiAgICAgIGlmKGNoKXtyLnNldFN0YXJ0QmVmb3JlKGNoKTtyLmNvbGxhcHNlKHRydWUpfQogICAgICBlbHNlIGlmKHIuc3RhcnRDb250YWluZXIubm9kZVR5cGU9PT0zKXsKICAgICAgICBjb25zdCB0eD1yLnN0YXJ0Q29udGFpbmVyLnRleHRDb250ZW50O2xldCBvPXIuc3RhcnRPZmZzZXQ7CiAgICAgICAgaWYobz4wJiZvPHR4Lmxlbmd0aCYmIS9ccy8udGVzdCh0eFtvXSkmJiEvXHMvLnRlc3QodHhbby0xXSkpe3doaWxlKG8+MCYmIS9ccy8udGVzdCh0eFtvLTFdKSlvLS07ci5zZXRTdGFydChyLnN0YXJ0Q29udGFpbmVyLG8pO3IuY29sbGFwc2UodHJ1ZSl9CiAgICAgIH0KICAgIH0KICAgIGNvbnN0IGY9ZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO2YuYXBwZW5kKHMsZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoJyAnKSk7CiAgICByLmluc2VydE5vZGUoZik7c3luYygpOwogIH0KICBUQUdTLmZvckVhY2gobm09PnsKICAgIGNvbnN0IGI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7Yi50eXBlPSdidXR0b24nO2IuY2xhc3NOYW1lPSdjaGlwIGJhcic7Yi50ZXh0Q29udGVudD1ubTtiYXJzW25tXT1iOwogICAgYi5vbnBvaW50ZXJkb3duPWU9PmRyYWcoZSxiLChldixtb3ZlZCk9PnsKICAgICAgaWYoIW1vdmVkKXNob3dJbmZvKG5tLHthZGQ6KCk9PnB1dChubSxudWxsKX0pOwogICAgICBlbHNlIGlmKGluQm94KGV2LmNsaWVudFgsZXYuY2xpZW50WSkpcHV0KG5tLGV2LmNsaWVudFgsZXYuY2xpZW50WSk7CiAgICB9KTsKICAgIGIub25rZXlkb3duPWU9PntpZihlLmtleT09PSdFbnRlcid8fGUua2V5PT09JyAnKXtlLnByZXZlbnREZWZhdWx0KCk7c2hvd0luZm8obm0se2FkZDooKT0+cHV0KG5tLG51bGwpfSl9fTsKICAgIHRyYXkuYXBwZW5kQ2hpbGQoYik7CiAgfSk7CiAgZWQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLGU9PnsKICAgIGNvbnN0IGNoPWUudGFyZ2V0LmNsb3Nlc3Q/ZS50YXJnZXQuY2xvc2VzdCgnLmNoaXAnKTpudWxsOwogICAgaWYoIWNoKXJldHVybjsKICAgIGNvbnN0IG5tPWNoLmRhdGFzZXQudGFnOwogICAgZHJhZyhlLGNoLChldixtb3ZlZCk9PnsKICAgICAgaWYoIW1vdmVkKXtzaG93SW5mbyhubSx7cmVtb3ZlOigpPT57Y2gucmVtb3ZlKCk7c3luYygpfX0pO3JldHVybn0KICAgICAgY2gucmVtb3ZlKCk7CiAgICAgIGlmKGluQm94KGV2LmNsaWVudFgsZXYuY2xpZW50WSkpcHV0KG5tLGV2LmNsaWVudFgsZXYuY2xpZW50WSk7ZWxzZSBzeW5jKCk7CiAgICB9KTsKICB9KTsKICBlZC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsc3luYyk7CiAgZWQuYWRkRXZlbnRMaXN0ZW5lcigncGFzdGUnLGU9PntlLnByZXZlbnREZWZhdWx0KCk7ZG9jdW1lbnQuZXhlY0NvbW1hbmQoJ2luc2VydFRleHQnLGZhbHNlLChlLmNsaXBib2FyZERhdGF8fHdpbmRvdy5jbGlwYm9hcmREYXRhKS5nZXREYXRhKCd0ZXh0JykpfSk7CiAgYy5hcHBlbmQobCxib3gsdHJheSk7CiAgcmV0dXJuIHtjLGlkZWF9Owp9CmZ1bmN0aW9uIGFkZENhcmQoKXsKICBjb25zdCB7YyxpZGVhfT1tYWtlSWRlYSgn2KfZhNmB2YPYsdipICcrKGlkZWFzLmxlbmd0aCsxKSxJbmZpbml0eSxjaGVjayk7CiAgaWRlYS5jYXJkPWM7aWRlYS5zdHJ1Y2s9ZmFsc2U7CiAgaWRlYXMucHVzaChpZGVhKTsKICBjb25zdCBwPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO3AudHlwZT0nYnV0dG9uJztwLmNsYXNzTmFtZT0ncGljayc7cC50ZXh0Q29udGVudD0n2YfYsNmHINin2YTYo9mB2LbZhCc7CiAgcC5vbmNsaWNrPSgpPT57YmVzdD1pZGVhcy5pbmRleE9mKGlkZWEpO2NhcmRzLmZvckVhY2goKHgsaSk9PnguY2xhc3NMaXN0LnRvZ2dsZSgnYmVzdCcsaT09PWJlc3QpKTtjaGVjaygpfTsKICBjLmFwcGVuZChwKTtsaXN0LmFwcGVuZENoaWxkKGMpO2NhcmRzLnB1c2goYyk7CiAgc3dpcGVTdHJpa2UoYyxpZGVhKTsKICByZXR1cm4gaWRlYTsKfQpmdW5jdGlvbiByZW51bWJlcigpe2NhcmRzLmZvckVhY2goKGMsaSk9Pntjb25zdCBsPWMucXVlcnlTZWxlY3RvcignbGFiZWwnKTtpZihsKWwudGV4dENvbnRlbnQ9J9in2YTZgdmD2LHYqSAnKyhpKzEpfSl9Ci8vINiq2YXYsdmK2LEg2KfZhNil2LXYqNi5INi52YTZiSDYp9mE2YHZg9ix2KkgKNiu2KfYsdisINmF2LHYqNi5INin2YTZg9iq2KfYqNipINmI2KfZhNij2LTYsdi32KkpINmK2LTYt9io2YfYpwpmdW5jdGlvbiBzd2lwZVN0cmlrZShjLGlkZWEpewogIGxldCBzeD0wLHN5PTAsZHg9MCxkb3duPWZhbHNlLGRyYWc9ZmFsc2UscGlkPTA7CiAgYy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsZT0+ewogICAgaWYoaWRlYS5zdHJ1Y2t8fGUudGFyZ2V0LmNsb3Nlc3QoJy5ib3gsLmNoaXBzLC5waWNrLGJ1dHRvbiwuc3RyaWtlT3YnKSlyZXR1cm47CiAgICBkb3duPXRydWU7ZHJhZz1mYWxzZTtzeD1lLmNsaWVudFg7c3k9ZS5jbGllbnRZO2R4PTA7cGlkPWUucG9pbnRlcklkOwogIH0pOwogIGMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLGU9PnsKICAgIGlmKCFkb3dufHxlLnBvaW50ZXJJZCE9PXBpZClyZXR1cm47CiAgICBkeD1lLmNsaWVudFgtc3g7Y29uc3QgZHk9ZS5jbGllbnRZLXN5OwogICAgaWYoIWRyYWcpewogICAgICBpZihNYXRoLmFicyhkeSk+MTQmJk1hdGguYWJzKGR5KT5NYXRoLmFicyhkeCkpe2Rvd249ZmFsc2U7cmV0dXJufQogICAgICBpZihNYXRoLmFicyhkeCk+MTAmJk1hdGguYWJzKGR4KT5NYXRoLmFicyhkeSkqMS41KXtkcmFnPXRydWU7Yy5jbGFzc0xpc3QuYWRkKCdkcmFnZ2luZycpO3RyeXtjLnNldFBvaW50ZXJDYXB0dXJlKHBpZCl9Y2F0Y2goXyl7fX0KICAgIH0KICAgIGlmKGRyYWcpe2Muc3R5bGUudHJhbnNmb3JtPSd0cmFuc2xhdGVYKCcrZHgrJ3B4KSc7Yy5zdHlsZS5vcGFjaXR5PVN0cmluZyhNYXRoLm1heCguMzUsMS1NYXRoLmFicyhkeCkvMzIwKSl9CiAgfSk7CiAgY29uc3QgZW5kPWU9PnsKICAgIGlmKCFkb3dufHxlLnBvaW50ZXJJZCE9PXBpZClyZXR1cm47CiAgICBkb3duPWZhbHNlOwogICAgY29uc3QgaGl0PWRyYWcmJk1hdGguYWJzKGR4KT45MCYmZS50eXBlIT09J3BvaW50ZXJjYW5jZWwnOwogICAgYy5jbGFzc0xpc3QucmVtb3ZlKCdkcmFnZ2luZycpO2Muc3R5bGUudHJhbnNmb3JtPScnO2Muc3R5bGUub3BhY2l0eT0nJzsKICAgIGlmKGRyYWcpdHJ5e2MucmVsZWFzZVBvaW50ZXJDYXB0dXJlKHBpZCl9Y2F0Y2goXyl7fQogICAgZHJhZz1mYWxzZTsKICAgIGlmKGhpdClzdHJpa2VJZGVhKGlkZWEpOwogIH07CiAgYy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLGVuZCk7Yy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJyxlbmQpOwp9CmZ1bmN0aW9uIHN0cmlrZUlkZWEoaWRlYSl7CiAgc3RvcElkZWFUaW1lcigpOwogIGlmKGlkZWEuc3RydWNrKXJldHVybjsKICBpZighaWRlYS50ZXh0KCkmJiFpZGVhLmJhcnMoKSlyZXR1cm47IC8vINmB2YPYsdipINmB2KfYttmK2Kkg2YXYpyDZgdmK2YfYpyDYtNmKINmK2YbYrdmB2LgKICBpZGVhLnNoZWxmSWQ9YWRkU2hlbGYoe2h0bWw6aWRlYS5odG1sKCl9KTsKICBpZGVhLnN0cnVjaz10cnVlOwogIGNvbnN0IGM9aWRlYS5jYXJkLGVkPWMucXVlcnlTZWxlY3RvcignLmVkaXRvcicpOwogIGVkLmNvbnRlbnRFZGl0YWJsZT0nZmFsc2UnO2MuY2xhc3NMaXN0LmFkZCgnc3RydWNrJyk7CiAgaWYoYmVzdD49MCYmaWRlYXNbYmVzdF09PT1pZGVhKXtiZXN0PS0xO2NhcmRzLmZvckVhY2goeD0+eC5jbGFzc0xpc3QucmVtb3ZlKCdiZXN0JykpfQogIGNvbnN0IG92PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO292LmNsYXNzTmFtZT0nc3RyaWtlT3YnOwogIGNvbnN0IGljPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtpYy5jbGFzc05hbWU9J3NvSWMnOwogIGljLmlubmVySFRNTD0nPHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGFyaWEtaGlkZGVuPSJ0cnVlIj48cGF0aCBkPSJNMTcgNy41QzE2LjQgNS42IDE0LjYgNC41IDEyLjIgNC41IDkuNCA0LjUgNy42IDUuOSA3LjYgNy45YzAgMS41IDEgMi40IDIuNyAzLjEiLz48cGF0aCBkPSJNMTMuNyAxM2MyLjIuNiAzLjQgMS42IDMuNCAzLjMgMCAyLjEtMiAzLjYtNC45IDMuNi0yLjUgMC00LjQtMS01LjEtMyIvPjxwYXRoIGQ9Ik0zLjUgMTJoMTciLz48L3N2Zz4nOwogIGNvbnN0IHQ9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYicpO3QudGV4dENvbnRlbnQ9J9iq2YUg2LTYt9ioINmH2LDZiiDYp9mE2YHZg9ix2KknOwogIGNvbnN0IHU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7dS50eXBlPSdidXR0b24nO3UuY2xhc3NOYW1lPSdnaG9zdCc7dS50ZXh0Q29udGVudD0n2KXZhNi62KfYoSDYp9mE2LTYt9ioJzsKICB1Lm9uY2xpY2s9KCk9PnVuc3RyaWtlSWRlYShpZGVhKTsKICBvdi5hcHBlbmQoaWMsdCx1KTtjLmluc2VydEJlZm9yZShvdixjLmZpcnN0Q2hpbGQpOwogIGNoZWNrKCk7Cn0KZnVuY3Rpb24gdW5zdHJpa2VJZGVhKGlkZWEpewogIGlmKCFpZGVhLnN0cnVjaylyZXR1cm47CiAgaWYoaWRlYS5zaGVsZklkKXtzaGVsZj1zaGVsZi5maWx0ZXIoeD0+eC5pZCE9PWlkZWEuc2hlbGZJZCk7c3RvcmUuc2V0KFNIRUxGX0tFWSxzaGVsZik7dXBkQ291bnRzKCl9CiAgaWRlYS5zaGVsZklkPW51bGw7aWRlYS5zdHJ1Y2s9ZmFsc2U7CiAgY29uc3QgYz1pZGVhLmNhcmQ7Yy5jbGFzc0xpc3QucmVtb3ZlKCdzdHJ1Y2snKTsKICBjb25zdCBvdj1jLnF1ZXJ5U2VsZWN0b3IoJy5zdHJpa2VPdicpO2lmKG92KW92LnJlbW92ZSgpOwogIGMucXVlcnlTZWxlY3RvcignLmVkaXRvcicpLmNvbnRlbnRFZGl0YWJsZT0ndHJ1ZSc7CiAgY2hlY2soKTsKfQpmdW5jdGlvbiBta0lkZWFzKE4pewogIHN0b3BJZGVhVGltZXIoKTsKICBsaXN0LnRleHRDb250ZW50PScnO2lkZWFzLmxlbmd0aD0wO2NhcmRzLmxlbmd0aD0wO2Jlc3Q9LTE7CiAgJCgnczMnKS5xdWVyeVNlbGVjdG9yKCdoMScpLnRleHRDb250ZW50PU49PT0zPyfYq9mE2KfYqyDYo9mB2YPYp9ixJzon2K7ZhdizINij2YHZg9in2LEnOwogIGZvcihsZXQgbj0wO248TjtuKyspYWRkQ2FyZCgpOwogIGNoZWNrKCk7Cn0KY29uc3QgYWRkSWRlYUJ0bj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTthZGRJZGVhQnRuLnR5cGU9J2J1dHRvbic7YWRkSWRlYUJ0bi5jbGFzc05hbWU9J2dob3N0JzthZGRJZGVhQnRuLmlkPSdhZGRJZGVhQnRuJzthZGRJZGVhQnRuLnRleHRDb250ZW50PSfvvIsg2KPYttmBINmB2YPYsdipJzsKYWRkSWRlYUJ0bi5vbmNsaWNrPSgpPT57Y29uc3QgaT1hZGRDYXJkKCk7cmVudW1iZXIoKTtjaGVjaygpO2kuY2FyZC5zY3JvbGxJbnRvVmlldyh7YmxvY2s6J2NlbnRlcicsYmVoYXZpb3I6J3Ntb290aCd9KX07Cmxpc3QuYWZ0ZXIoYWRkSWRlYUJ0bik7Cm1rSWRlYXMoNSk7Ci8vINin2YTYsdis2YjYuSDZhdmGINin2YTYo9is2LLYp9ihINmK2YjYr9mKINmE2YbZgdizINi02KfYtNipINin2YTZgdmD2LHYqSDYp9mE2YTZiiDYrNinINmF2YbZh9inCmxldCBpZGVhU2NyZWVuPSdzMyc7CmxldCB2aWRlb0lkZWE9Jyc7CmNvbnN0IHVzZUlkZWE9KHRleHQsZnJvbSk9Pnt2aWRlb0lkZWE9dGV4dDtpZGVhU2NyZWVuPWZyb207JCgnY2hvc2VuJykudGV4dENvbnRlbnQ9J9mB2YPYsdiq2YM6ICcrdGV4dDtzaG93KCdzNCcpfTsKZnVuY3Rpb24gc2luZ2xlKHByZSxzY3JlZW4sbmVlZCxtYXgpewogIGxldCBvbmU7CiAgY29uc3QgY2g9KCk9PnsKICAgIGlmKCFvbmUpcmV0dXJuOwogICAgY29uc3QgbXNnPSFvbmUuaWRlYS50ZXh0KCk/J9in2YPYqtioINmB2YPYsdiq2YMg2KPZiNmELic6KG5lZWQ9PT00P2NvcmVOKG9uZS5pZGVhLnRhZ3MoKSk8NDpvbmUuaWRlYS50YWdzKCkuc2l6ZTxuZWVkKT8obmVlZD09PTQ/J9mE2KfYstmFINin2YTYo9i02LHYt9ipINin2YTYo9ix2KjYudipINin2YTYo9iz2KfYs9mK2KkgKNin2YTZg9mI2YXZitiv2YrYpyDYp9iu2KrZitin2LHZitipKS4nOifYrdi3INi02LHZiti32YrZhiDZhdmGINi02LHYp9mK2Lcg2KfZhNmF2LTYp9i52LEg2LnZhNmJINin2YTYo9mC2YQuJyk6Jyc7CiAgICAkKHByZSsnSGludCcpLnRleHRDb250ZW50PW1zZzskKHByZSsnR28nKS5kaXNhYmxlZD0hIW1zZzsKICB9OwogIG9uZT1tYWtlSWRlYSgn2YHZg9ix2KrZgycsbWF4LGNoKTskKHByZSsnQm94JykuYXBwZW5kQ2hpbGQob25lLmMpO2NoKCk7CiAgJChwcmUrJ0dvJykub25jbGljaz0oKT0+dXNlSWRlYShvbmUuaWRlYS50ZXh0KCksc2NyZWVuKTsKfQpzaW5nbGUoJ21pbmUnLCdzTWluZScsNCxJbmZpbml0eSk7c2luZ2xlKCdlYXN5Jywnc0Vhc3knLDIsSW5maW5pdHkpOwokKCdoYXZlWWVzJykub25jbGljaz0oKT0+cGxheShbCiAgWyfwn4yfJywn2K3ZhNmI2Iwg2LnZhtiv2YMg2YHZg9ix2KkhJywn2K7ZhNmG2Kcg2YbYt9mE2LnZh9inINmF2YYg2LHYp9iz2YMg2YjZhtmD2KrYqNmH2Kcg2KjYtNmD2YQg2YjYp9i22K0uJ10sCiAgWyfwn46tJywn2KPYsdio2Lkg2YXYtNin2LnYsScsJ9mB2YPYsdiq2YMg2YTYp9iy2YUg2KrYrdiq2YjZiiDYudmE2Ykg2KfZhNin2LPYqtmD2LTYp9mBINmI2KfZhNit2YXYp9izINmI2KfZhNmB2LbZiNmEINmI2KfZhNiq2LTZiNmK2YIuINin2LPYrdioINmD2YQg2LTYsdmK2Lcg2YTZhdmD2KfZhtmHINiv2KfYrtmEINin2YTZhti12Iwg2YjYqtmC2K/YsSDYqti22YrZgSDYp9mE2YPZiNmF2YrYr9mK2Kcg2YPZhdin2YYuJ10KXSwn2KfZg9iq2Kgg2YHZg9ix2KrZiicsJ3NNaW5lJyk7CiQoJ2hhdmVObycpLm9uY2xpY2s9KCk9PnBsYXkoW1sn8J+knScsJ9mI2YTYpyDZitmH2YXZgycsJ9mF2Kcg2LnZhtiv2YMg2YHZg9ix2KnYnyDYqNmG2LfZhNi52YfYpyDYs9mI2KfYjCDYrti32YjYqSDYrti32YjYqS4nXV0sJ9in2YTYqtin2YTZiicsJ3NLaW5kJyk7CiQoJ2hhdmVCYWNrJykub25jbGljaz0oKT0+c2hvdygnczInKTsKJCgna2luZEVhc3knKS5vbmNsaWNrPSgpPT5wbGF5KFsKICBbJ/CfkYAnLCfZg9mGINij2YbYqiDYp9mE2YXYtNin2YfYrycsJ9mB2YPZkdixINio2YHZg9ix2KnYjCDZhNmIINmD2YbYqiDYo9mG2Kog2KfZhNmF2LTYp9mH2K/YjCDYqNiq2YPZiNmGINmF2YfYqtmFINmI2YXYs9iq2YXYqti5INio2KfZhNmF2LTYp9mH2K/YqSDZiNiq2KjZiiDYp9mE2YXYstmK2K8uJ10sCiAgWyfinIzvuI8nLCfZhdi02KfYudixINio2YTYpyDYrdiv2YjYrycsJ9in2YPYqtioINmB2YPYsdipINmI2K3Yr9ip2Iwg2YjYp9iu2KrYsSDZhNmH2Kcg2LTYsdmK2LfZitmGINij2Ygg2KPZg9ir2LEg2YXZhiDYtNix2KfZiti3INin2YTZhdi02KfYudixLiDZhdinINmB2YrZhyDYrdivINij2LnZhNmJLiddCl0sJ9in2YPYqtioINmB2YPYsdiq2YonLCdzRWFzeScpOwpjb25zdCB0aWVyPShOLG5hbWUsaWNvbik9PigpPT57bWtJZGVhcyhOKTtwbGF5KFsKICBbaWNvbiwn2YHZg9ix2KkgJytuYW1lLCfYqNiq2YPYqtioICcrKE49PT0zPyfYq9mE2KfYqyc6J9iu2YXYsycpKycg2KPZgdmD2KfYsS4g2YfYp9mE2KrZhdix2YrZhiDZiti52YjZkdivINi52YLZhNmDINiq2K/YsdmK2KzZitin2Ysg2LnZhNmJINin2YTYo9mB2YPYp9ixINin2YTYudmF2YrZgtipLiddLAogIFsn8J+OrScsJ9ij2LHYqNi5INmF2LTYp9i52LEnLCfZg9mEINmB2YPYsdipINmE2KfYstmFINmB2YrZh9inINin2YTYqti02YjZitmCINmI2KfZhNit2YXYp9izINmI2KfZhNmB2LbZiNmEINmI2KfZhNin2LPYqtmD2LTYp9mB2Iwg2YjYp9mE2YPZiNmF2YrYr9mK2Kcg2KfYrtiq2YrYp9ix2YrYqS4nXSwKICBbJ/Cfj4YnLCfYp9iu2KrYsSDYp9mE2KPZgtmI2YknLCfZhNmF2Kcg2KrYrtmE2LXYjCDYp9i22LrYtyDCq9mH2LDZhyDYp9mE2KPZgdi22YTCuyDYudmE2Ykg2KPZgtmI2KfZh9inLiddCl0sJ9mK2YTYpyDZhtio2K/YoycsJ3MzJyl9OwokKCdraW5kU3Ryb25nJykub25jbGljaz10aWVyKDMsJ9mC2YjZitipJywn8J+noCcpOwokKCdraW5kTGVnZW5kJykub25jbGljaz10aWVyKDUsJ9ij2LPYt9mI2LHZitipJywn8J+PhicpOwokKCdraW5kQmFjaycpLm9uY2xpY2s9KCk9PnNob3coJ3NIYXZlJyk7CiQoJ21pbmVCYWNrJykub25jbGljaz0oKT0+c2hvdygnc0hhdmUnKTsKJCgnZWFzeUJhY2snKS5vbmNsaWNrPSgpPT5zaG93KCdzS2luZCcpOwpnby5vbmNsaWNrPSgpPT51c2VJZGVhKGlkZWFzW2Jlc3RdLnRleHQoKSwnczMnKTsKY29uc3QgV09SRFM9Wy4uLlRBR1NdOwpjb25zdCBlZDQ9JCgnZWQ0JyksaGludDQ9JCgnaGludDQnKSxkb25lND0kKCdkb25lNCcpOwpsZXQgYXJtZWQ9bnVsbDtjb25zdCBNSEVMUD0n2KfYtNiu2Lcg2KjYpdi12KjYudmDINmB2YjZgiDYp9mE2YPZhNin2YXYjCDZiNio2LnYr9mH2Kcg2KfYtti62Lcg2LnZhNmJINin2YTZhdmE2YjZkdmGLic7CmZ1bmN0aW9uIHNldEFybWVkKHYpe2FybWVkPXY7Y29uc3QgYj0kKCdwaW5TcmMnKTtiLmNsYXNzTGlzdC50b2dnbGUoJ29uLXBpbicsdj09PSdwaW4nKTtiLnRleHRDb250ZW50PXY9PT0ncGluJz8n8J+TjCDYp9i22LrYtyDYudmE2Ykg2KfZhNmD2YTZhdipJzon8J+TjCDYtti5INiv2KjZiNizJzskKCdtSGVscCcpLnRleHRDb250ZW50PXY9PT0ncGluJz8n2KfYtti62Lcg2LnZhNmJINij2YLYsdioINmD2YTZhdipINmE2YTYtNmKINin2YTZhNmKINiq2K3Yqtin2KzZh9iMINmI2KfZhNiv2KjZiNizINmK2KzZhNizINmB2YjZgtmH2KcuINin2LbYuti3INin2YTYstixINmF2LHYqSDYq9in2YbZitipINmE2KXZitmC2KfZgdmHLic6TUhFTFB9CmZ1bmN0aW9uIGRyb3BNYXJrKGNscyx4LHkpewogIGNvbnN0IHc9bmVhcmVzdFdvcmQoeCx5KTtpZighdylyZXR1cm4gbnVsbDsKICBjb25zdCBtPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTttLmNsYXNzTmFtZT1jbHM7bS5jb250ZW50RWRpdGFibGU9J2ZhbHNlJzsKICBtLmRhdGFzZXQud29yZD13LndvcmQ7bS5kYXRhc2V0Lm5lZWQ9Jyc7bS5kYXRhc2V0LmRlc2M9Jyc7bS5kYXRhc2V0LnNlYz0nJzttLmRhdGFzZXQubGJsPScnO20uc3R5bGUuc2V0UHJvcGVydHkoJy0tdycsdy53KydweCcpOwogIGNvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKTtyLnNldFN0YXJ0KHcubix3LmVuZCk7ci5jb2xsYXBzZSh0cnVlKTtyLmluc2VydE5vZGUobSk7cmV0dXJuIG07Cn0KZWQ0LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJyxlPT57CiAgaWYoIWFybWVkfHxlLnRhcmdldC5jbG9zZXN0KCcucGluLC50bSwuZmVhdCcpKXJldHVybjsKICBlLnByZXZlbnREZWZhdWx0KCk7ZS5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTsKICBjb25zdCBtPWRyb3BNYXJrKGFybWVkLGUuY2xpZW50WCxlLmNsaWVudFkpO2lmKCFtKXJldHVybjsKICByZW5kZXJOZWVkcygpO2lmKGFybWVkPT09J3RtJylvcGVuUG9wKG0pOwp9LHRydWUpOwplZDQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGU9Pntjb25zdCB0PWUudGFyZ2V0LmNsb3Nlc3QmJmUudGFyZ2V0LmNsb3Nlc3QoJy50bScpO2lmKHQmJmVkNC5jbGFzc0xpc3QuY29udGFpbnMoJ3BsYWNpbmcnKSlvcGVuUG9wKHQpfSk7CmZ1bmN0aW9uIGZtdFQobil7cmV0dXJuIE1hdGguZmxvb3Iobi82MCkrJzonK1N0cmluZyhuJTYwKS5wYWRTdGFydCgyLCcwJyl9CmZ1bmN0aW9uIHJlbmRlclRpbWVzKCl7CiAgY29uc3QgTD0kKCd0TGlzdCcpO2lmKCFMKXJldHVybjtMLnRleHRDb250ZW50PScnOwogIGNvbnN0IGE9Wy4uLmVkNC5xdWVyeVNlbGVjdG9yQWxsKCcudG0nKV0uZmlsdGVyKHg9PnguZGF0YXNldC5zZWMhPT0nJyk7CiAgaWYoIWEubGVuZ3RoKXtMLnRleHRDb250ZW50PSfZhdinINit2LfZitiqINiq2YjZgtmK2KrYp9iqINio2LnYry4nO3JldHVybn0KICBsZXQgcHJldj0wOwogIGEuZm9yRWFjaCh4PT57Y29uc3Qgbj0reC5kYXRhc2V0LnNlYyxkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2QuY2xhc3NOYW1lPSdtdHh0JztkLnRleHRDb250ZW50PSfij7EgJytmbXRUKG4pKycg4oCUINio2LnYryDCqycreC5kYXRhc2V0LndvcmQrJ8K7ICgrJysobi1wcmV2KSsnINirKScrKG48cHJldj8nIOKAlCDYp9mG2KrYqNmHOiDYo9mC2YQg2YXZhiDYp9mE2YTZiiDZgtio2YTZhyc6JycpO3ByZXY9bjtMLmFwcGVuZENoaWxkKGQpfSk7Cn0KbGV0IHN0YXJ0ZWQ9ZmFsc2UsbGFzdFZhbGlkPScnOwpjb25zdCB2YWxpZD10eD0+dHg9PT0nJ3x8V09SRFMuc29tZSh3PT53LnN0YXJ0c1dpdGgodHgpKTsKY29uc3QgcGxhaW49KCk9Pntjb25zdCBrPWVkNC5jbG9uZU5vZGUodHJ1ZSk7ay5xdWVyeVNlbGVjdG9yQWxsKCcuY2hpcCcpLmZvckVhY2goeD0+eC5yZW1vdmUoKSk7cmV0dXJuIGsudGV4dENvbnRlbnQucmVwbGFjZSgvXHUwMGEwL2csJyAnKS50cmltKCl9OwpmdW5jdGlvbiBjYXJldEVuZCgpe2NvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKTtyLnNlbGVjdE5vZGVDb250ZW50cyhlZDQpO3IuY29sbGFwc2UoZmFsc2UpO2NvbnN0IGc9Z2V0U2VsZWN0aW9uKCk7Zy5yZW1vdmVBbGxSYW5nZXMoKTtnLmFkZFJhbmdlKHIpfQpmdW5jdGlvbiB1cGRhdGUoKXsKICBjb25zdCBuPXZpZEtpbmQ9PT0nc2hvcnQnP2Rpc3RpbmN0VGFncyhlZDQpOmVkNC5xdWVyeVNlbGVjdG9yQWxsKCcuY2hpcCcpLmxlbmd0aDsKICBsZXQgbXNnPScnOwogIGlmKCFzdGFydGVkKW1zZz0n2KfYqNiv2KMg2KjYs9mF2Kkg2LTYudmI2LHZitipOiDYp9mD2KrYqCDYqti02YjZitmCINij2Ygg2K3Zhdin2LMg2KPZiCDZgdi22YjZhCDYo9mIINin2LPYqtmD2LTYp9mBLiDYo9mKINmD2YTYp9mFINir2KfZhtmKINmK2YbYrdiw2YEg2YTZhdinINiq2LbYuti3INmF2LPYp9mB2KkuJzsKICBlbHNlIGlmKCFwbGFpbigpKW1zZz0n2KfZg9iq2Kgg2YHZg9ix2KrZgyDYqNi52K8g2KfZhNi02LHZiti3Lic7CiAgZWxzZSBpZihuPDIpbXNnPSh2aWRLaW5kPT09J3Nob3J0Jz8n2YHZiiDYp9mE2LTZiNix2Kog2YTYp9iy2YUg2LTYsdmK2LfZitmGINmF2LTYp9i52LEg2YXYrtiq2YTZgdmK2YYg2YHZiiDZg9mEINmF2LPYqti32YrZhNiMINmF2Ygg2YjYp9it2K86ICc6J9mE2KfYstmFINiz2YXYqtin2YYg2LTYudmI2LHZitiq2KfZhiDZgtio2YQg2YXYpyDYqtmG2KrZgtmEOiAnKSsn2KfZg9iq2Kgg2KfYs9mFINiz2YXYqSDYq9in2YbZitipINmB2Yog2KfZhNmF2YPYp9mGINin2YTZhNmKINiq2KjZitmHLic7CiAgZWxzZSBpZighJCgndGl0bGU0JykudmFsdWUudHJpbSgpKW1zZz0n2KfYtti62LcgItin2YTYrdiv2KsiINmI2KfZg9iq2Kgg2KfZhNmB2YPYsdipINin2YTZhdmF2YrYstipINin2YTYq9in2YbZiNmK2KkgKNi52YbZiNin2YYg2KfZhNmF2LPYqti32YrZhCkuJzsKICBoaW50NC50ZXh0Q29udGVudD1tc2c7ZG9uZTQuZGlzYWJsZWQ9ISFtc2c7Cn0KY29uc3QgREVGU0M9W3tuOifYtNiu2LXZitipJyx0OifZitmC2YjZhCAtJyxzOidhJyxjOjF9LHtuOifZhdi02YfYrycsdDonJyxzOidiJyxjOjJ9LHtuOifZhNmC2LfYqScsdDonJyxzOidjJyxjOjN9LHtuOifZhdik2KvYsScsdDon2LXZiNiqIC0nLHM6J2QnLGM6NH0se246J9in2YbYqtmC2KfZhCcsdDonJyxzOidmJyxjOjV9XTsKY29uc3QgU0hBUEVTPVtbJ2EnLCfZg9mE2KfYs9mK2YMnXSxbJ2InLCfZg9io2LPZiNmE2KknXSxbJ2MnLCfZiNix2YLYqSddLFsnZCcsJ9mE2YjYrSddLFsnZScsJ9mG2KfYudmFJ10sWydmJywn2YXYp9im2YQnXV07CmNvbnN0IENPTFM9WyfYsNmH2KjZiicsJ9ij2LLYsdmCJywn2YbYp9ix2YonLCfYqNmG2YHYs9is2YonLCfYo9iu2LbYsScsJ9iz2YXYp9mI2YonXTsKbGV0IFNDPVtdLHNjRWRpdD0tMSxjdXJTPSdhJyxjdXJDPTEsbGFzdFI9bnVsbDsKdHJ5e2NvbnN0IHJhdz1sb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnbmFtZVNob3J0Y3V0cycpO2lmKHJhdz09PW51bGwpe1NDPURFRlNDLm1hcCh4PT4oey4uLnh9KSk7bG9jYWxTdG9yYWdlLnNldEl0ZW0oJ25hbWVTaG9ydGN1dHMnLEpTT04uc3RyaW5naWZ5KFNDKSl9ZWxzZXtjb25zdCB2PUpTT04ucGFyc2UocmF3KTtpZihBcnJheS5pc0FycmF5KHYpKVNDPXYubWFwKHg9PnR5cGVvZiB4PT09J3N0cmluZyc/e246eCx0OifZitmC2YjZhCAtJ306eCkuZmlsdGVyKHg9PngmJnR5cGVvZiB4Lm49PT0nc3RyaW5nJyYmeC5uKX19Y2F0Y2goXyl7fQpjb25zdCBzaENscz1pdD0+JyBzaC0nKyhpdC5zfHwnYScpKycgYy0nKyhpdC5jfHwxKTsKZnVuY3Rpb24gbWtTQyhpdCl7Y29uc3QgYz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7Yy5jbGFzc05hbWU9J3NjJytzaENscyhpdCk7Yy5jb250ZW50RWRpdGFibGU9J2ZhbHNlJztjLmRhdGFzZXQubj1pdC5uO2NvbnN0IGI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYicpO2IudGV4dENvbnRlbnQ9aXQubjtjLmFwcGVuZChiKTtpZihpdC50KWMuYXBwZW5kKCcgJytpdC50KTtyZXR1cm4gY30KZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignc2VsZWN0aW9uY2hhbmdlJywoKT0+e2NvbnN0IGc9Z2V0U2VsZWN0aW9uKCk7aWYoZy5yYW5nZUNvdW50JiZlZDQuY29udGFpbnMoZy5hbmNob3JOb2RlKSlsYXN0Uj1nLmdldFJhbmdlQXQoMCkuY2xvbmVSYW5nZSgpfSk7CmZ1bmN0aW9uIGluc1NDKGl0KXsKICBpZighc3RhcnRlZCl7aGludDQudGV4dENvbnRlbnQ9J9in2KjYr9ijINio2LPZhdipINi02LnZiNix2YrYqSDYo9mI2YQgKNiq2LTZiNmK2YLYjCDYrdmF2KfYs9iMINmB2LbZiNmE2Iwg2KfYs9iq2YPYtNin2YEp2Iwg2YjYqNi52K/Zh9inINiq2LTYqti62YQg2KfZhNin2K7Yqti12KfYsdin2KouJztyZXR1cm59CiAgZWQ0LmZvY3VzKHtwcmV2ZW50U2Nyb2xsOnRydWV9KTsKICBsZXQgcj1sYXN0UiYmZWQ0LmNvbnRhaW5zKGxhc3RSLnN0YXJ0Q29udGFpbmVyKT9sYXN0Ui5jbG9uZVJhbmdlKCk6bnVsbDsKICBpZighcil7Y2FyZXRFbmQoKTtyPWdldFNlbGVjdGlvbigpLmdldFJhbmdlQXQoMCl9CiAgci5jb2xsYXBzZShmYWxzZSk7CiAgY29uc3QgYz1ta1NDKGl0KSxzcD1kb2N1bWVudC5jcmVhdGVUZXh0Tm9kZSgnXHUwMGEwJyk7ci5pbnNlcnROb2RlKHNwKTtyLmluc2VydE5vZGUoYyk7CiAgY29uc3QgbnI9ZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKTtuci5zZXRTdGFydChzcCwxKTtuci5jb2xsYXBzZSh0cnVlKTtjb25zdCBnPWdldFNlbGVjdGlvbigpO2cucmVtb3ZlQWxsUmFuZ2VzKCk7Zy5hZGRSYW5nZShucik7bGFzdFI9bnIuY2xvbmVSYW5nZSgpOwogIGVkNC5kaXNwYXRjaEV2ZW50KG5ldyBFdmVudCgnaW5wdXQnLHtidWJibGVzOnRydWV9KSk7Cn0KZnVuY3Rpb24gc2hvd0VkaXQob24peyQoJ3NjRWRpdCcpLmhpZGRlbj0hb247JCgnc2NFZGl0VG9nJykuc2V0QXR0cmlidXRlKCdhcmlhLWV4cGFuZGVkJyxvbik7JCgnc2NFZGl0VG9nJykudGV4dENvbnRlbnQ9b24/J+KWsiDYpdiu2YHYp9ihINin2YTYqti52K/ZitmEJzon4pqZINiq2LnYr9mK2YQg2KfZhNin2K7Yqti12KfYsdin2KonO2lmKG9uKSQoJ3NjRWRpdCcpLnNjcm9sbEludG9WaWV3KHtibG9jazonbmVhcmVzdCd9KX0KZnVuY3Rpb24gZHJhd0JhcigpewogIGNvbnN0IEI9JCgnc2NCYXInKTtCLnRleHRDb250ZW50PScnOwogIFNDLmZvckVhY2goaXQ9PnsKICAgIGNvbnN0IGI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7Yi50eXBlPSdidXR0b24nO2IuY2xhc3NOYW1lPSdzY2InK3NoQ2xzKGl0KTsKICAgIGNvbnN0IG49ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYicpO24udGV4dENvbnRlbnQ9aXQubjtiLmFwcGVuZChuKTsKICAgIGlmKGl0LnQpe2NvbnN0IG09ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc21hbGwnKTttLnRleHRDb250ZW50PWl0LnQ7Yi5hcHBlbmQobSl9CiAgICBiLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9il2K/Ysdin2KwgJytpdC5uKTsKICAgIGIuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLGU9PmUucHJldmVudERlZmF1bHQoKSk7CiAgICBiLm9uY2xpY2s9KCk9Pmluc1NDKGl0KTtCLmFwcGVuZENoaWxkKGIpOwogIH0pOwogIGNvbnN0IGE9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7YS50eXBlPSdidXR0b24nO2EuY2xhc3NOYW1lPSdzY2Igc2NiLWFkZCc7YS50ZXh0Q29udGVudD0n77yLJzthLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9il2LbYp9mB2Kkg2KfYrtiq2LXYp9ixINis2K/ZitivJyk7CiAgYS5vbmNsaWNrPSgpPT57c2hvd0VkaXQodHJ1ZSk7JCgnc2NOZXcnKS5mb2N1cygpfTtCLmFwcGVuZENoaWxkKGEpOwp9CmZ1bmN0aW9uIGRyYXdQaWNrKCl7CiAgY29uc3QgUz0kKCdzY1NoYXBlcycpO1MudGV4dENvbnRlbnQ9Jyc7CiAgU0hBUEVTLmZvckVhY2goKFtrLGxdKT0+e2NvbnN0IGI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7Yi50eXBlPSdidXR0b24nO2IuY2xhc3NOYW1lPSdzY2Igc2gtJytrKycgYy0nK2N1ckMrKGN1clM9PT1rPycgb24nOicnKTtiLnRleHRDb250ZW50PWw7Yi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsY3VyUz09PWspO2Iub25jbGljaz0oKT0+e2N1clM9aztkcmF3UGljaygpfTtTLmFwcGVuZENoaWxkKGIpfSk7CiAgY29uc3QgQz0kKCdzY0NvbG9ycycpO0MudGV4dENvbnRlbnQ9Jyc7CiAgQ09MUy5mb3JFYWNoKChsLGkpPT57Y29uc3QgYj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtiLnR5cGU9J2J1dHRvbic7Yi5jbGFzc05hbWU9J3NjYyBjLScrKGkrMSkrKGN1ckM9PT1pKzE/JyBvbic6JycpO2Iuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJyxsKTtiLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJyxjdXJDPT09aSsxKTtiLm9uY2xpY2s9KCk9PntjdXJDPWkrMTtkcmF3UGljaygpfTtDLmFwcGVuZENoaWxkKGIpfSk7CiAgZHJhd1ByZXYoKTsKfQpmdW5jdGlvbiBkcmF3UHJldigpe2NvbnN0IFA9JCgnc2NQcmV2Jyk7UC50ZXh0Q29udGVudD0nJztQLmFwcGVuZChta1NDKHtuOiQoJ3NjTmV3JykudmFsdWUudHJpbSgpfHwn2KfYs9mFINin2YTYp9iu2KrYtdin2LEnLHQ6JCgnc2NUeHQnKS52YWx1ZS50cmltKCksczpjdXJTLGM6Y3VyQ30pKX0KZnVuY3Rpb24gZHJhd1NDKCl7CiAgY29uc3QgTD0kKCdzY0xpc3QnKTtMLnRleHRDb250ZW50PScnOwogIFNDLmZvckVhY2goKGl0LGkpPT57CiAgICBjb25zdCBkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2QuY2xhc3NOYW1lPSdzY2Jhcicrc2hDbHMoaXQpOwogICAgY29uc3QgdD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTt0LmNsYXNzTmFtZT0ndCc7Y29uc3QgYj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdiJyk7Yi50ZXh0Q29udGVudD1pdC5uO3QuYXBwZW5kKGIpO2lmKGl0LnQpdC5hcHBlbmQoJyAnK2l0LnQpOwogICAgY29uc3QgZT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtlLnR5cGU9J2J1dHRvbic7ZS50ZXh0Q29udGVudD0n4pyOJztlLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9iq2LnYr9mK2YQg2KfZhNin2K7Yqti12KfYsSAnK2l0Lm4pOwogICAgZS5vbmNsaWNrPSgpPT57JCgnc2NOZXcnKS52YWx1ZT1pdC5uOyQoJ3NjVHh0JykudmFsdWU9aXQudHx8Jyc7Y3VyUz1pdC5zfHwnYSc7Y3VyQz1pdC5jfHwxO2RyYXdQaWNrKCk7c2NFZGl0PWk7JCgnc2NBZGQnKS50ZXh0Q29udGVudD0n2K3Zgdi4INin2YTYqti52K/ZitmEJzskKCdzY05ldycpLmZvY3VzKCl9OwogICAgY29uc3QgeD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTt4LnR5cGU9J2J1dHRvbic7eC50ZXh0Q29udGVudD0n4pyVJzt4LnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9it2LDZgSDYp9mE2KfYrtiq2LXYp9ixICcraXQubik7CiAgICB4Lm9uY2xpY2s9KCk9PntTQy5zcGxpY2UoaSwxKTtzY0VkaXQ9LTE7JCgnc2NBZGQnKS50ZXh0Q29udGVudD0n2KXYttin2YHYqSDYp9mE2KfYrtiq2LXYp9ixJztzYXZlU0MoKX07CiAgICBkLmFwcGVuZCh0LGUseCk7TC5hcHBlbmRDaGlsZChkKTsKICB9KTsKICBkcmF3QmFyKCk7Cn0KZnVuY3Rpb24gc2F2ZVNDKCl7dHJ5e2xvY2FsU3RvcmFnZS5zZXRJdGVtKCduYW1lU2hvcnRjdXRzJyxKU09OLnN0cmluZ2lmeShTQykpfWNhdGNoKF8pe31kcmF3U0MoKX0KZnVuY3Rpb24gYWRkU0MoKXsKICBjb25zdCBuPSQoJ3NjTmV3JykudmFsdWUudHJpbSgpLHQ9JCgnc2NUeHQnKS52YWx1ZS50cmltKCk7CiAgaWYoIW4peyQoJ3NjTmV3JykuZm9jdXMoKTtyZXR1cm59CiAgY29uc3QgaXQ9e24sdCxzOmN1clMsYzpjdXJDfTsKICBpZihzY0VkaXQ+PTApU0Nbc2NFZGl0XT1pdDtlbHNlIFNDPVNDLmZpbHRlcih4PT54Lm4hPT1uKS5jb25jYXQoaXQpOwogIHNjRWRpdD0tMTskKCdzY0FkZCcpLnRleHRDb250ZW50PSfYpdi22KfZgdipINin2YTYp9iu2KrYtdin2LEnOyQoJ3NjTmV3JykudmFsdWU9Jyc7JCgnc2NUeHQnKS52YWx1ZT0n2YrZgtmI2YQgLSc7Y3VyUz0nYSc7Y3VyQz0xO2RyYXdQaWNrKCk7c2F2ZVNDKCk7Cn0KJCgnc2NBZGQnKS5vbmNsaWNrPWFkZFNDOwpbJ3NjTmV3Jywnc2NUeHQnXS5mb3JFYWNoKGlkPT4kKGlkKS5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsZHJhd1ByZXYpKTsKWydzY05ldycsJ3NjVHh0J10uZm9yRWFjaChpZD0+JChpZCkub25rZXlkb3duPWU9PntpZihlLmtleT09PSdFbnRlcicmJiFlLmlzQ29tcG9zaW5nKXtlLnByZXZlbnREZWZhdWx0KCk7YWRkU0MoKX19KTsKZHJhd1BpY2soKTtkcmF3U0MoKTsKJCgnc2NFZGl0VG9nJykub25jbGljaz0oKT0+c2hvd0VkaXQoJCgnc2NFZGl0JykuaGlkZGVuKTsKZnVuY3Rpb24gY29udmVydCgpewogIGNvbnN0IGc9Z2V0U2VsZWN0aW9uKCk7aWYoIWcucmFuZ2VDb3VudClyZXR1cm47CiAgY29uc3Qgbj1nLmZvY3VzTm9kZTtpZighbnx8bi5ub2RlVHlwZSE9PTN8fCFlZDQuY29udGFpbnMobikpcmV0dXJuOwogIGNvbnN0IGJlZm9yZT1uLmRhdGEuc2xpY2UoMCxnLmZvY3VzT2Zmc2V0KTsKICBpZihzdGFydGVkKXtmb3IoY29uc3QgaXQgb2YgU0MpewogICAgY29uc3Qgbm09aXQubixkYmw9bm0rbm0uc2xpY2UoLTEpOwogICAgaWYoYmVmb3JlLmVuZHNXaXRoKGRibCkpe2NvbnN0IHN0PWJlZm9yZS5sZW5ndGgtZGJsLmxlbmd0aDsKICAgICAgaWYoc3Q9PT0wfHwvW1xzXHUwMGEwXS8udGVzdChiZWZvcmVbc3QtMV0pKXsKICAgICAgICBjb25zdCByPWRvY3VtZW50LmNyZWF0ZVJhbmdlKCk7ci5zZXRTdGFydChuLHN0KTtyLnNldEVuZChuLGJlZm9yZS5sZW5ndGgpO3IuZGVsZXRlQ29udGVudHMoKTsKICAgICAgICBjb25zdCBjPW1rU0MoaXQpOwogICAgICAgIGNvbnN0IHNwPWRvY3VtZW50LmNyZWF0ZVRleHROb2RlKCdcdTAwYTAnKTtyLmluc2VydE5vZGUoc3ApO3IuaW5zZXJ0Tm9kZShjKTsKICAgICAgICBjb25zdCBucj1kb2N1bWVudC5jcmVhdGVSYW5nZSgpO25yLnNldFN0YXJ0KHNwLDEpO25yLmNvbGxhcHNlKHRydWUpO2cucmVtb3ZlQWxsUmFuZ2VzKCk7Zy5hZGRSYW5nZShucik7cmV0dXJuOwogICAgICB9fQogIH19CiAgY29uc3QgbT1iZWZvcmUubWF0Y2goLyhefFxzKSjYqti02YjZitmCfNit2YXYp9izfNmB2LbZiNmEfNin2LPYqtmD2LTYp9mBfNmD2YjZhdmK2K/ZitinKShccz8pJC8pOwogIGlmKCFtKXJldHVybjsKICBjb25zdCBzdGFydD1iZWZvcmUubGVuZ3RoLW1bMl0ubGVuZ3RoLW1bM10ubGVuZ3RoOwogIGNvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKTtyLnNldFN0YXJ0KG4sc3RhcnQpO3Iuc2V0RW5kKG4sYmVmb3JlLmxlbmd0aCk7ci5kZWxldGVDb250ZW50cygpOwogIGNvbnN0IGNoaXA9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO2NoaXAuY2xhc3NOYW1lPSdjaGlwIG9uJztjaGlwLmNvbnRlbnRFZGl0YWJsZT0nZmFsc2UnO2NoaXAuZGF0YXNldC50YWc9bVsyXTtjaGlwLnRleHRDb250ZW50PW1bMl07CiAgY29uc3Qgc3A9ZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoJ1x1MDBhMCcpOwogIHIuaW5zZXJ0Tm9kZShzcCk7ci5pbnNlcnROb2RlKGNoaXApOwogIGNvbnN0IG5yPWRvY3VtZW50LmNyZWF0ZVJhbmdlKCk7bnIuc2V0U3RhcnQoc3AsMSk7bnIuY29sbGFwc2UodHJ1ZSk7Zy5yZW1vdmVBbGxSYW5nZXMoKTtnLmFkZFJhbmdlKG5yKTsKICBzdGFydGVkPXRydWU7Cn0KZnVuY3Rpb24gb25JbnB1dChlKXsKICBpZihlLmlzQ29tcG9zaW5nKXJldHVybjsKICB1bnN0aWNrKCk7CiAgY29udmVydCgpOwogIGlmKCFzdGFydGVkJiYvW1xzXHUwMGEwXSQvLnRlc3QoZWQ0LnRleHRDb250ZW50KSl7ZWQ0LnRleHRDb250ZW50PScnO2NhcmV0RW5kKCl9CiAgdXBkYXRlKCk7Cn0KZWQ0LmFkZEV2ZW50TGlzdGVuZXIoJ2JlZm9yZWlucHV0JyxlPT57CiAgaWYoIXN0YXJ0ZWQmJihlLmlucHV0VHlwZT09PSdpbnNlcnRQYXJhZ3JhcGgnfHxlLmlucHV0VHlwZT09PSdpbnNlcnRMaW5lQnJlYWsnKSl7ZS5wcmV2ZW50RGVmYXVsdCgpO2VkNC50ZXh0Q29udGVudD0nJzt1cGRhdGUoKX0KfSk7CmVkNC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsb25JbnB1dCk7CmVkNC5hZGRFdmVudExpc3RlbmVyKCdjb21wb3NpdGlvbmVuZCcsKCk9Pm9uSW5wdXQoe30pKTsKZWQ0LmFkZEV2ZW50TGlzdGVuZXIoJ3Bhc3RlJyxlPT57ZS5wcmV2ZW50RGVmYXVsdCgpO2lmKHN0YXJ0ZWQpZG9jdW1lbnQuZXhlY0NvbW1hbmQoJ2luc2VydFRleHQnLGZhbHNlLChlLmNsaXBib2FyZERhdGF8fHdpbmRvdy5jbGlwYm9hcmREYXRhKS5nZXREYXRhKCd0ZXh0JykpfSk7CnVwZGF0ZSgpOwpjb25zdCB0YWJzPXt0YWJBOiQoJ3RhYkEnKSx0YWJNOiQoJ3RhYk0nKSx0YWJGOiQoJ3RhYkYnKSx0YWJUOiQoJ3RhYlQnKX07CmNvbnN0IGZpdD0oKT0+e2NvbnN0IHQ9JCgndGl0bGU0Jyk7d2hpbGUodC52YWx1ZS5sZW5ndGgmJnQuc2Nyb2xsV2lkdGg+dC5jbGllbnRXaWR0aCl0LnZhbHVlPXQudmFsdWUuc2xpY2UoMCwtMSl9OwokKCd0aXRsZTQnKS5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsZT0+e2lmKCFlLmlzQ29tcG9zaW5nKWZpdCgpO3VwZGF0ZSgpfSk7CiQoJ3RpdGxlNCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NvbXBvc2l0aW9uZW5kJywoKT0+e2ZpdCgpO3VwZGF0ZSgpfSk7CmNvbnN0IG1hcmtzPXt9O2xldCBtSWQ9MCxjdXI9bnVsbCxkcmFnRnJvbT1udWxsLHByZXZpZXc9bnVsbDsKY29uc3QgbWFya2luZz0oKT0+ZWQ0LmNsYXNzTGlzdC5jb250YWlucygnbWFya2luZycpOwpjb25zdCBwYXJ0c09mPWlkPT5bLi4uZWQ0LnF1ZXJ5U2VsZWN0b3JBbGwoJ21hcmtbZGF0YS1tPSInK2lkKyciXScpXTsKZnVuY3Rpb24gdW53cmFwKG0pe2NvbnN0IHA9bS5wYXJlbnROb2RlO3doaWxlKG0uZmlyc3RDaGlsZClwLmluc2VydEJlZm9yZShtLmZpcnN0Q2hpbGQsbSk7bS5yZW1vdmUoKTtwLm5vcm1hbGl6ZSgpfQpjb25zdCB0ZXh0Tm9kZXM9KCk9Pntjb25zdCB3PWRvY3VtZW50LmNyZWF0ZVRyZWVXYWxrZXIoZWQ0LE5vZGVGaWx0ZXIuU0hPV19URVhUKSxhPVtdO2xldCBuO3doaWxlKG49dy5uZXh0Tm9kZSgpKWlmKCFuLnBhcmVudEVsZW1lbnQuY2xvc2VzdCgnLmNoaXAsLnNjJykpYS5wdXNoKG4pO3JldHVybiBhfTsKLy8g2KfZhNmD2YTZhdipINin2YTZhNmKINiq2K3YqiDYp9mE2KXYtdio2LkKZnVuY3Rpb24gd29yZEF0KHgseSl7CiAgY29uc3Qgcj1yYW5nZUF0KHgseSk7aWYoIXIpcmV0dXJuIG51bGw7CiAgY29uc3Qgbj1yLnN0YXJ0Q29udGFpbmVyO2lmKG4ubm9kZVR5cGUhPT0zfHwhZWQ0LmNvbnRhaW5zKG4pfHxuLnBhcmVudEVsZW1lbnQuY2xvc2VzdCgnLmNoaXAsLnNjJykpcmV0dXJuIG51bGw7CiAgbGV0IGE9ci5zdGFydE9mZnNldCxiPWE7Y29uc3QgdD1uLmRhdGE7CiAgd2hpbGUoYT4wJiYhL1xzLy50ZXN0KHRbYS0xXSkpYS0tO3doaWxlKGI8dC5sZW5ndGgmJiEvXHMvLnRlc3QodFtiXSkpYisrOwogIHJldHVybiBhPGI/e24sYSxifTpudWxsOwp9CmZ1bmN0aW9uIHNwYW4ocCxxKXsKICBjb25zdCByPWRvY3VtZW50LmNyZWF0ZVJhbmdlKCkscz1kb2N1bWVudC5jcmVhdGVSYW5nZSgpO3Iuc2V0U3RhcnQocC5uLHAuYSk7ci5zZXRFbmQocC5uLHAuYik7cy5zZXRTdGFydChxLm4scS5hKTtzLnNldEVuZChxLm4scS5iKTsKICBpZihzLmNvbXBhcmVCb3VuZGFyeVBvaW50cyhSYW5nZS5TVEFSVF9UT19TVEFSVCxyKTwwKXIuc2V0U3RhcnQocS5uLHEuYSk7CiAgaWYocy5jb21wYXJlQm91bmRhcnlQb2ludHMoUmFuZ2UuRU5EX1RPX0VORCxyKT4wKXIuc2V0RW5kKHEubixxLmIpOwogIHJldHVybiByOwp9CmZ1bmN0aW9uIHdyYXAocmFuZ2UpewogIGNvbnN0IGlkPVN0cmluZygrK21JZCk7CiAgY29uc3Qgc2Vncz10ZXh0Tm9kZXMoKS5maWx0ZXIobj0+cmFuZ2UuaW50ZXJzZWN0c05vZGUobikpLm1hcChuPT4oe24sYTpuPT09cmFuZ2Uuc3RhcnRDb250YWluZXI/cmFuZ2Uuc3RhcnRPZmZzZXQ6MCxiOm49PT1yYW5nZS5lbmRDb250YWluZXI/cmFuZ2UuZW5kT2Zmc2V0Om4ubGVuZ3RofSkpLmZpbHRlcihnPT5nLmI+Zy5hJiZnLm4uZGF0YS5zbGljZShnLmEsZy5iKS50cmltKCkmJiFnLm4ucGFyZW50RWxlbWVudC5jbG9zZXN0KCdtYXJrJykpOwogIHNlZ3MuZm9yRWFjaChnPT57Y29uc3Qgcj1kb2N1bWVudC5jcmVhdGVSYW5nZSgpO3Iuc2V0U3RhcnQoZy5uLGcuYSk7ci5zZXRFbmQoZy5uLGcuYik7Y29uc3QgbT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdtYXJrJyk7bS5kYXRhc2V0Lm09aWQ7ci5zdXJyb3VuZENvbnRlbnRzKG0pO20uZGF0YXNldC50PW0udGV4dENvbnRlbnR9KTsKICBpZihzZWdzLmxlbmd0aCltYXJrc1tpZF09e3RleHQ6Jyd9Owp9CmxldCBwdHM9W107CmNvbnN0IGRyYXc9ZT0+e3B0cy5wdXNoKGUuY2xpZW50WCsnLCcrZS5jbGllbnRZKTskKCd0cmFpbExpbmUnKS5zZXRBdHRyaWJ1dGUoJ3BvaW50cycscHRzLmpvaW4oJyAnKSl9Owpjb25zdCB3aXBlPSgpPT57cHRzPVtdOyQoJ3RyYWlsTGluZScpLnNldEF0dHJpYnV0ZSgncG9pbnRzJywnJyl9OwovLyDYqtix2YLZitmFINin2YTYtNiu2LfYp9iqINit2LPYqCDYqtix2KrZitio2YfYpyDZgdmKINin2YTZhti1CmZ1bmN0aW9uIHJlbnVtYmVyKCl7CiAgY29uc3Qgc2Vlbj17fTtsZXQgbj0wOwogIGVkNC5xdWVyeVNlbGVjdG9yQWxsKCdtYXJrJykuZm9yRWFjaChtPT57bS5yZW1vdmVBdHRyaWJ1dGUoJ2RhdGEtbicpO2NvbnN0IGlkPW0uZGF0YXNldC5tO2lmKCFzZWVuW2lkXSl7c2VlbltpZF09KytuO20uZGF0YXNldC5uPW59fSk7CiAgcmV0dXJuIHNlZW47Cn0KLy8g2KPZiiDZg9iq2KfYqNipINis2K/Zitiv2Kkg2K/Yp9iu2YQg2KfZhNi02K7YtyDYo9mIINio2LnYr9mHINiq2LfZhNi5INmF2YbZhwpmdW5jdGlvbiBwb2ludChyb290LG9mZil7CiAgY29uc3Qgdz1kb2N1bWVudC5jcmVhdGVUcmVlV2Fsa2VyKHJvb3QsTm9kZUZpbHRlci5TSE9XX1RFWFQpO2xldCBuLGxhc3Q9bnVsbDsKICB3aGlsZShuPXcubmV4dE5vZGUoKSl7aWYob2ZmPD1uLmxlbmd0aClyZXR1cm4gW24sb2ZmXTtvZmYtPW4ubGVuZ3RoO2xhc3Q9bn0KICByZXR1cm4gbGFzdD9bbGFzdCxsYXN0Lmxlbmd0aF06W3Jvb3QsMF07Cn0KZnVuY3Rpb24gY3V0VGFpbChtLG9mZil7Y29uc3Qgcj1kb2N1bWVudC5jcmVhdGVSYW5nZSgpO3Iuc2V0U3RhcnQoLi4ucG9pbnQobSxvZmYpKTtyLnNldEVuZChtLG0uY2hpbGROb2Rlcy5sZW5ndGgpO3JldHVybiByLmV4dHJhY3RDb250ZW50cygpfQpmdW5jdGlvbiB1bnN0aWNrKCl7CiAgZWQ0LnF1ZXJ5U2VsZWN0b3JBbGwoJ21hcmsnKS5mb3JFYWNoKG09PnsKICAgIGNvbnN0IG9sZD1tLmRhdGFzZXQudCxub3c9bS50ZXh0Q29udGVudDsKICAgIGlmKG9sZD09PW5vdyYmbm93KXJldHVybjsKICAgIGxldCBhPTA7d2hpbGUoYTxub3cubGVuZ3RoJiZhPG9sZC5sZW5ndGgmJm5vd1thXT09PW9sZFthXSlhKys7CiAgICBsZXQgej0wO3doaWxlKHo8bm93Lmxlbmd0aC1hJiZ6PG9sZC5sZW5ndGgtYSYmbm93W25vdy5sZW5ndGgtMS16XT09PW9sZFtvbGQubGVuZ3RoLTEtel0peisrOwogICAgY29uc3QgZW5kPW5vdy5sZW5ndGgtejsKICAgIGlmKGVuZD5hKXsKICAgICAgY29uc3QgZz1nZXRTZWxlY3Rpb24oKTtsZXQgY2FyZXQ9bnVsbDsKICAgICAgaWYoZy5yYW5nZUNvdW50JiZtLmNvbnRhaW5zKGcuZm9jdXNOb2RlKSl7Y29uc3Qgcj1kb2N1bWVudC5jcmVhdGVSYW5nZSgpO3Iuc2V0U3RhcnQobSwwKTtyLnNldEVuZChnLmZvY3VzTm9kZSxnLmZvY3VzT2Zmc2V0KTtjYXJldD1yLnRvU3RyaW5nKCkubGVuZ3RofQogICAgICBjb25zdCB0YWlsPWN1dFRhaWwobSxlbmQpLG1pZD1jdXRUYWlsKG0sYSk7CiAgICAgIGNvbnN0IGFkZGVkPWRvY3VtZW50LmNyZWF0ZVRleHROb2RlKG1pZC50ZXh0Q29udGVudCk7CiAgICAgIG0uYWZ0ZXIoYWRkZWQpO21pZC5xdWVyeVNlbGVjdG9yQWxsKCcucGluJykuZm9yRWFjaCh4PT5hZGRlZC5hZnRlcih4KSk7CiAgICAgIGlmKHRhaWwudGV4dENvbnRlbnR8fHRhaWwucXVlcnlTZWxlY3RvcignLnBpbicpKXtjb25zdCB0PW0uY2xvbmVOb2RlKGZhbHNlKTt0LmNsYXNzTGlzdC50b2dnbGUoJ3NhdmVkJyxtLmNsYXNzTGlzdC5jb250YWlucygnc2F2ZWQnKSk7dC5hcHBlbmQodGFpbCk7dC5kYXRhc2V0LnQ9dC50ZXh0Q29udGVudDsoYWRkZWQubmV4dFNpYmxpbmc/YWRkZWQucGFyZW50Tm9kZS5pbnNlcnRCZWZvcmUodCxhZGRlZC5uZXh0U2libGluZyk6YWRkZWQucGFyZW50Tm9kZS5hcHBlbmRDaGlsZCh0KSl9CiAgICAgIGlmKGNhcmV0IT09bnVsbCl7CiAgICAgICAgaWYoY2FyZXQ+PWEmJmNhcmV0PD1lbmQpZy5jb2xsYXBzZShhZGRlZCxjYXJldC1hKTsKICAgICAgICBlbHNlIGlmKGNhcmV0PGEpZy5jb2xsYXBzZSguLi5wb2ludChtLGNhcmV0KSk7CiAgICAgIH0KICAgIH0KICAgIG0uZGF0YXNldC50PW0udGV4dENvbnRlbnQ7CiAgICBpZighbS50ZXh0Q29udGVudCl7CiAgICAgIC8vINmG2YHZgyDYp9mE2LTYrti3INin2YTZgdin2LbZiiDZiNmG2K7ZhNmKINin2YTYs9i32LEg2KfZhNis2K/ZitivINmI2KfZhNmF2KTYtNixINmF2YPYp9mG2YfZhQogICAgICBjb25zdCBnPWdldFNlbGVjdGlvbigpLGluc2lkZT1nLnJhbmdlQ291bnQmJm0uY29udGFpbnMoZy5mb2N1c05vZGUpLHBhcj1tLnBhcmVudE5vZGUsaT1bLi4ucGFyLmNoaWxkTm9kZXNdLmluZGV4T2YobSk7CiAgICAgIHdoaWxlKG0uZmlyc3RDaGlsZClwYXIuaW5zZXJ0QmVmb3JlKG0uZmlyc3RDaGlsZCxtKTttLnJlbW92ZSgpOwogICAgICBpZihpbnNpZGUpZy5jb2xsYXBzZShwYXIsaSk7CiAgICB9CiAgfSk7Cn0KZnVuY3Rpb24gc2hvd1NlbChyKXtjb25zdCBnPWdldFNlbGVjdGlvbigpO2cucmVtb3ZlQWxsUmFuZ2VzKCk7aWYocilnLmFkZFJhbmdlKHIpfQplZDQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLGU9PnsKICBpZighbWFya2luZygpKXJldHVybjtlLnByZXZlbnREZWZhdWx0KCk7CiAgaWYoZS50YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKCdwaW4nKSl7ZHJhZ1BpbihlLGUudGFyZ2V0KTtyZXR1cm59CiAgY2xvc2VQb3AoKTsKICBjb25zdCBoaXQ9ZS50YXJnZXQuY2xvc2VzdCgnbWFyaycpOwogIGRyYWdGcm9tPXt4OmUuY2xpZW50WCx5OmUuY2xpZW50WSxoaXQsdzp3b3JkQXQoZS5jbGllbnRYLGUuY2xpZW50WSl9O3ByZXZpZXc9bnVsbDsKICBlZDQuc2V0UG9pbnRlckNhcHR1cmUoZS5wb2ludGVySWQpO3dpcGUoKTtkcmF3KGUpOwp9KTsKZWQ0LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJyxlPT57CiAgaWYoIWRyYWdGcm9tKXJldHVybjtkcmF3KGUpOwogIGlmKCFkcmFnRnJvbS53fHxNYXRoLmh5cG90KGUuY2xpZW50WC1kcmFnRnJvbS54LGUuY2xpZW50WS1kcmFnRnJvbS55KTw4KXJldHVybjsKICBjb25zdCB3PXdvcmRBdChlLmNsaWVudFgsZS5jbGllbnRZKTtpZih3KXtwcmV2aWV3PXNwYW4oZHJhZ0Zyb20udyx3KTtzaG93U2VsKHByZXZpZXcpfQp9KTsKZWQ0LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsKCk9PnsKICBjb25zdCBkPWRyYWdGcm9tO2RyYWdGcm9tPW51bGw7d2lwZSgpO2lmKCFkKXJldHVybjtzaG93U2VsKG51bGwpOwogIGlmKHByZXZpZXcpe3dyYXAocHJldmlldyk7cHJldmlldz1udWxsO3JlbmRlck5lZWRzKCl9CiAgZWxzZSBpZihkLmhpdClvcGVuTShkLmhpdC5kYXRhc2V0Lm0pOwp9KTsKZWQ0LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCgpPT57ZHJhZ0Zyb209cHJldmlldz1udWxsO3dpcGUoKTtzaG93U2VsKG51bGwpfSk7CmZ1bmN0aW9uIHJlbmRlck5lZWRzKCl7CiAgcmVudW1iZXIoKTsKICBjb25zdCBubD0kKCdtTmVlZHNMaXN0Jyk7bmwudGV4dENvbnRlbnQ9Jyc7CiAgZWQ0LnF1ZXJ5U2VsZWN0b3JBbGwoJy5waW4nKS5mb3JFYWNoKHg9Pntjb25zdCBkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2QuY2xhc3NOYW1lPSdtdHh0JztkLnRleHRDb250ZW50PSfwn5OMICcreC5kYXRhc2V0LndvcmQrJyDigJQgJysoeC5kYXRhc2V0Lm5lZWR8fCfZhdinINmD2KrYqNiqINin2YTYp9it2KrZitin2Kwg2KjYudivJyk7bmwuYXBwZW5kQ2hpbGQoZCl9KTsKICBpZighbmwuZmlyc3RDaGlsZClubC50ZXh0Q29udGVudD0n2YXYpyDZgdmK2Ycg2KfYrdiq2YrYp9is2KfYqiDYqNi52K8uJzsKICByZW5kZXJUaW1lcygpOwp9Ci8vINij2YLYsdioINmD2YTZhdipINmE2YXZg9in2YYg2KrYsdmDINin2YTYr9io2YjYswpmdW5jdGlvbiBuZWFyZXN0V29yZCh4LHkpewogIGxldCBiZXN0PW51bGwsbWluPUluZmluaXR5OwogIHRleHROb2RlcygpLmZvckVhY2gobj0+e2Zvcihjb25zdCBtIG9mIG4uZGF0YS5tYXRjaEFsbCgvW15cc1x1MDBhMF0rL2cpKXsKICAgIGNvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKTtyLnNldFN0YXJ0KG4sbS5pbmRleCk7ci5zZXRFbmQobixtLmluZGV4K21bMF0ubGVuZ3RoKTsKICAgIGZvcihjb25zdCBiIG9mIHIuZ2V0Q2xpZW50UmVjdHMoKSl7Y29uc3QgZD1NYXRoLmh5cG90KE1hdGgubWF4KGIubGVmdC14LDAseC1iLnJpZ2h0KSxNYXRoLm1heChiLnRvcC15LDAseS1iLmJvdHRvbSkpO2lmKGQ8bWluKXttaW49ZDtiZXN0PXtuLHN0YXJ0Om0uaW5kZXgsZW5kOm0uaW5kZXgrbVswXS5sZW5ndGgsbWlkOihiLmxlZnQrYi5yaWdodCkvMix3OmIud2lkdGgsd29yZDptWzBdfX19CiAgfX0pOwogIHJldHVybiBiZXN0Owp9CmxldCBjdXJQaW49bnVsbDsKZnVuY3Rpb24gY2xvc2VQb3AoKXsKICAkKCdwaW5Qb3AnKS5zdHlsZS5kaXNwbGF5PSdub25lJzsKICBjb25zdCBwPWN1clBpbjtjdXJQaW49bnVsbDsKICBpZihwJiZwLmNsYXNzTGlzdC5jb250YWlucygnZmVhdCcpJiYhcC5kYXRhc2V0Lm5lZWQpcmVtb3ZlUGluKHApOwogIGVsc2UgaWYocCYmcC5jbGFzc0xpc3QuY29udGFpbnMoJ3RtJykmJiFwLmRhdGFzZXQuc2VjKXtyZW1vdmVQaW4ocCk7cmVuZGVyVGltZXMoKX0gLy8g2YXZitiy2Kkg2YHYp9i22YrYqSDZhdinINiq2YbYrdmB2LgKfQpmdW5jdGlvbiBvcGVuUG9wKHBpbil7CiAgY3VyUGluPXBpbjtjb25zdCBwb3A9JCgncGluUG9wJykscj1waW4uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCksRj1waW4uY2xhc3NMaXN0LmNvbnRhaW5zKCdmZWF0JyksVD1waW4uY2xhc3NMaXN0LmNvbnRhaW5zKCd0bScpOwogICQoJ3BpblRleHQnKS5wbGFjZWhvbGRlcj1UPyfYp9mE2KvYp9mG2YrYqSAo2YXYq9mE2KfZiyAxMiknOkY/J9in2YPYqtioINi02LHYrSDYp9mE2YXZitiy2KknOifZiNi0INiq2K3Yqtin2KzYnyc7JCgncGluVGV4dCcpLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsVD8n2KfZhNir2KfZhtmK2KknOkY/J9i02LHYrSDYp9mE2YXZitiy2KknOifYp9mE2KfYrdiq2YrYp9isJyk7JCgncGluVGV4dCcpLmlucHV0TW9kZT1UPydudW1lcmljJzondGV4dCc7CiAgJCgncGluVGV4dCcpLnZhbHVlPShUP3Bpbi5kYXRhc2V0LnNlYzpGP3Bpbi5kYXRhc2V0LmRlc2M6cGluLmRhdGFzZXQubmVlZCl8fCcnO3BvcC5zdHlsZS5kaXNwbGF5PSdibG9jayc7CiAgcG9wLnN0eWxlLmxlZnQ9TWF0aC5tYXgoOCxNYXRoLm1pbihyLmxlZnQtMTEwLGlubmVyV2lkdGgtMjQ4KSkrJ3B4JzsKICBwb3Auc3R5bGUudG9wPU1hdGgubWF4KDgsTWF0aC5taW4oci5ib3R0b20rOCxpbm5lckhlaWdodC1wb3Aub2Zmc2V0SGVpZ2h0LTgpKSsncHgnOwogICQoJ3BpblRleHQnKS5mb2N1cyh7cHJldmVudFNjcm9sbDp0cnVlfSk7Cn0KZnVuY3Rpb24gcmVtb3ZlUGluKHBpbil7Y29uc3QgcGFyPXBpbi5wYXJlbnROb2RlO3Bpbi5yZW1vdmUoKTtpZihwYXIpcGFyLm5vcm1hbGl6ZSgpfQpmdW5jdGlvbiBkcmFnUGluKGUsb2xkLGtpbmQscHJlc2V0KXsKICBjb25zdCBGPW9sZD9vbGQuY2xhc3NMaXN0LmNvbnRhaW5zKCdmZWF0Jyk6a2luZD09PSdmZWF0JyxpY29uPUY/J+KtkCc6J/Cfk4wnOwogIGUucHJldmVudERlZmF1bHQoKTtjbG9zZVBvcCgpOwogIGNvbnN0IHN4PWUuY2xpZW50WCxzeT1lLmNsaWVudFk7bGV0IGc9bnVsbDsKICBjb25zdCBtdj1ldj0+ewogICAgaWYoIWcmJk1hdGguaHlwb3QoZXYuY2xpZW50WC1zeCxldi5jbGllbnRZLXN5KT44KXtnPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2cuY2xhc3NOYW1lPSdwaW5naG9zdCc7Zy50ZXh0Q29udGVudD1pY29uO2RvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoZyl9CiAgICBpZihnKXtnLnN0eWxlLmxlZnQ9ZXYuY2xpZW50WCsncHgnO2cuc3R5bGUudG9wPWV2LmNsaWVudFkrJ3B4J30KICB9OwogIGNvbnN0IHVwPWV2PT57CiAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsbXYpO2RvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsdXApO2RvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLHVwKTsKICAgIGNvbnN0IG1vdmVkPSEhZztpZihnKWcucmVtb3ZlKCk7CiAgICBpZihldi50eXBlPT09J3BvaW50ZXJjYW5jZWwnKXJldHVybjsKICAgIGlmKCFtb3ZlZCl7aWYob2xkKW9wZW5Qb3Aob2xkKTtyZXR1cm59CiAgICBjb25zdCBiPWJveEVkLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLGluc2lkZT1ldi5jbGllbnRYPj1iLmxlZnQmJmV2LmNsaWVudFg8PWIucmlnaHQmJmV2LmNsaWVudFk+PWIudG9wJiZldi5jbGllbnRZPD1iLmJvdHRvbTsKICAgIGNvbnN0IG5lZWQ9b2xkP29sZC5kYXRhc2V0Lm5lZWQ6cHJlc2V0fHwnJyxkZXNjPW9sZD9vbGQuZGF0YXNldC5kZXNjfHwnJzonJzsKICAgIGlmKCFpbnNpZGUpe2lmKG9sZCl7cmVtb3ZlUGluKG9sZCk7cmVuZGVyTmVlZHMoKX1yZXR1cm59CiAgICBpZihvbGQpcmVtb3ZlUGluKG9sZCk7CiAgICBjb25zdCB3PW5lYXJlc3RXb3JkKGV2LmNsaWVudFgsZXYuY2xpZW50WSk7aWYoIXcpcmV0dXJuOwogICAgY29uc3QgcGluPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtwaW4uY2xhc3NOYW1lPUY/J2ZlYXQnOidwaW4nO3Bpbi5jb250ZW50RWRpdGFibGU9J2ZhbHNlJztwaW4uZGF0YXNldC53b3JkPXcud29yZDtwaW4uZGF0YXNldC5uZWVkPW5lZWQ7cGluLmRhdGFzZXQuZGVzYz1kZXNjO3Bpbi5zdHlsZS5zZXRQcm9wZXJ0eSgnLS13Jyx3LncrJ3B4Jyk7CiAgICBjb25zdCByPWRvY3VtZW50LmNyZWF0ZVJhbmdlKCk7ci5zZXRTdGFydCh3Lm4sRiYmZXYuY2xpZW50WD53Lm1pZD93LnN0YXJ0OncuZW5kKTtyLmNvbGxhcHNlKHRydWUpO3IuaW5zZXJ0Tm9kZShwaW4pOwogICAgcmVuZGVyTmVlZHMoKTsKICAgIGlmKEYmJiFuZWVkKW9wZW5Qb3AocGluKTsKICB9OwogIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJyxtdik7ZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJyx1cCk7ZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsdXApOwp9CiQoJ3BpblNyYycpLm9uY2xpY2s9KCk9PnNldEFybWVkKGFybWVkPT09J3Bpbic/bnVsbDoncGluJyk7Ci8vINin2YTYtNix2KfZiti3INin2YTYq9in2KjYqtipOiDYqtmG2K3Zgdi4INmB2Yog2KfZhNmF2KrYtdmB2K0KbGV0IHN0cmlwcz1bXTsKdHJ5e2NvbnN0IHY9SlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnZmVhdFN0cmlwcycpKTtpZihBcnJheS5pc0FycmF5KHYpKXN0cmlwcz12LmZpbHRlcih4PT50eXBlb2YgeD09PSdzdHJpbmcnKX1jYXRjaChfKXt9CmNvbnN0IGxpYj0kKCdsaWInKSxiYXI9JCgnbGliU2Nyb2xsJyksbGliQm94PSQoJ2xpYkJveCcpOwpjb25zdCByb29tPSgpPT5saWIuc2Nyb2xsV2lkdGgtbGliLmNsaWVudFdpZHRoOwpmdW5jdGlvbiBzeW5jQmFyKCl7Y29uc3QgbT1yb29tKCk7YmFyLmRpc2FibGVkPW08PTA7YmFyLnZhbHVlPW0+MD9NYXRoLmFicyhsaWIuc2Nyb2xsTGVmdCkvbSoxMDA6MH0KYmFyLm9uaW5wdXQ9KCk9PntsaWIuc2Nyb2xsTGVmdD0tYmFyLnZhbHVlLzEwMCpyb29tKCl9OwpsaWIub25zY3JvbGw9c3luY0JhcjsKZnVuY3Rpb24gcmVuZGVyTGliKCl7CiAgbGliLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zdHJpcCcpLmZvckVhY2goeD0+eC5yZW1vdmUoKSk7CiAgc3RyaXBzLmZvckVhY2goKHQsaSk9PnsKICAgIGNvbnN0IGQ9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7ZC5jbGFzc05hbWU9J3N0cmlwJzsKICAgIGNvbnN0IG49ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO24udGV4dENvbnRlbnQ9J+KtkCAnK3Q7bi5vbnBvaW50ZXJkb3duPWU9PmRyYWdQaW4oZSxudWxsLCdmZWF0Jyx0KTsKICAgIGNvbnN0IHg9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7eC50eXBlPSdidXR0b24nO3gudGV4dENvbnRlbnQ9J+KclSc7eC5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCfYrdiw2YEg2KfZhNi02LHZiti3ICcrdCk7CiAgICB4Lm9uY2xpY2s9KCk9PntzdHJpcHMuc3BsaWNlKGksMSk7c2F2ZUxpYigpfTsKICAgIGQuYXBwZW5kKG4seCk7bGliLmluc2VydEJlZm9yZShkLGxpYkJveCk7CiAgfSk7CiAgc3luY0JhcigpOwp9CmZ1bmN0aW9uIHNhdmVMaWIoKXt0cnl7bG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2ZlYXRTdHJpcHMnLEpTT04uc3RyaW5naWZ5KHN0cmlwcykpfWNhdGNoKF8pe31yZW5kZXJMaWIoKX0KZnVuY3Rpb24gYWRkU3RyaXAoKXtjb25zdCB0PSQoJ2xpYk5ldycpLnZhbHVlLnRyaW0oKTtpZighdCl7JCgnbGliTmV3JykuZm9jdXMoKTtyZXR1cm59aWYoIXN0cmlwcy5pbmNsdWRlcyh0KSlzdHJpcHMucHVzaCh0KTskKCdsaWJOZXcnKS52YWx1ZT0nJztzYXZlTGliKCk7bGliLnNjcm9sbExlZnQ9LXJvb20oKTtzeW5jQmFyKCl9CiQoJ2xpYkFkZCcpLm9uY2xpY2s9YWRkU3RyaXA7CiQoJ2xpYk5ldycpLm9ua2V5ZG93bj1lPT57aWYoZS5rZXk9PT0nRW50ZXInJiYhZS5pc0NvbXBvc2luZyl7ZS5wcmV2ZW50RGVmYXVsdCgpO2FkZFN0cmlwKCl9fTsKcmVuZGVyTGliKCk7CmVkNC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsZT0+ewogIGlmKCFlZDQuY2xhc3NMaXN0LmNvbnRhaW5zKCdwbGFjaW5nJykpcmV0dXJuO2UucHJldmVudERlZmF1bHQoKTsKICBpZihlLnRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMoJ2ZlYXQnKSlkcmFnUGluKGUsZS50YXJnZXQpO2Vsc2UgY2xvc2VQb3AoKTsKfSk7CiQoJ3BpblNhdmUnKS5vbmNsaWNrPSgpPT57CiAgY29uc3Qgdj0kKCdwaW5UZXh0JykudmFsdWUudHJpbSgpOwogIGlmKGN1clBpbiYmY3VyUGluLmNsYXNzTGlzdC5jb250YWlucygndG0nKSl7CiAgICBjb25zdCBuPXBhcnNlSW50KHYucmVwbGFjZSgvW9mgLdmpXS9nLGQ9PifZoNmh2aLZo9mk2aXZptmn2ajZqScuaW5kZXhPZihkKSksMTApOwogICAgaWYoaXNOYU4obil8fG48MHx8bj5zZWNOKCkpeyQoJ3BpblRleHQnKS5mb2N1cygpO3JldHVybn0KICAgIGN1clBpbi5kYXRhc2V0LnNlYz1TdHJpbmcobik7Y3VyUGluLmRhdGFzZXQubGJsPSfij7EgJytmbXRUKG4pOwogIH1lbHNlIGlmKGN1clBpbiljdXJQaW4uZGF0YXNldFtjdXJQaW4uY2xhc3NMaXN0LmNvbnRhaW5zKCdmZWF0Jyk/J2Rlc2MnOiduZWVkJ109djsKICBjbG9zZVBvcCgpO3JlbmRlck5lZWRzKCk7Cn07CiQoJ3BpbkRlbCcpLm9uY2xpY2s9KCk9PntpZihjdXJQaW4pcmVtb3ZlUGluKGN1clBpbik7Y3VyUGluPW51bGw7JCgncGluUG9wJykuc3R5bGUuZGlzcGxheT0nbm9uZSc7cmVuZGVyTmVlZHMoKX07CmNvbnN0IGFyb3VuZD0oKT0+W2JveEVkLCQoJ3BhbmVNJyksJCgnYmFjazMnKSwkKCdpZGVhQnRuJykucGFyZW50RWxlbWVudCxkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjczQgLnRhYnMnKV07CmxldCBtWT0wOwpmdW5jdGlvbiBvcGVuTShpZCl7CiAgbVk9d2luZG93LnNjcm9sbFk7Y3VyPWlkO2NvbnN0IG09bWFya3NbaWRdOyQoJ21TZWwnKS50ZXh0Q29udGVudD1yZW51bWJlcigpW2lkXSsnLiAnK3BhcnRzT2YoaWQpLm1hcCh4PT54LnRleHRDb250ZW50KS5qb2luKCcgJyk7CiAgJCgnbVRleHQnKS52YWx1ZT1tLnRleHQ7Y2xvc2VQb3AoKTsKICBhcm91bmQoKS5mb3JFYWNoKHg9Pnguc3R5bGUuZGlzcGxheT0nbm9uZScpOyQoJ2Nob3NlbicpLnN0eWxlLmRpc3BsYXk9J25vbmUnOyQoJ2lkZWFCdG4nKS5zZXRBdHRyaWJ1dGUoJ2FyaWEtZXhwYW5kZWQnLCdmYWxzZScpOyQoJ21Gb2N1cycpLnN0eWxlLmRpc3BsYXk9J2Jsb2NrJzskKCdsaW5rQWxsJykuc3R5bGUuZGlzcGxheT0nbm9uZSc7JCgnaGludEwnKS5zdHlsZS5kaXNwbGF5PSdub25lJzsKfQpmdW5jdGlvbiBjbG9zZU0oKXskKCdtRm9jdXMnKS5zdHlsZS5kaXNwbGF5PSdub25lJzthcm91bmQoKS5mb3JFYWNoKHg9Pnguc3R5bGUuZGlzcGxheT0nJyk7ZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3M0IC50YWJzJykuc3R5bGUuZGlzcGxheT0nZmxleCc7JCgncGFuZU0nKS5zdHlsZS5kaXNwbGF5PSdibG9jayc7JCgnaGludEwnKS5zdHlsZS5kaXNwbGF5PScnO3Nob3dMaW5rKCk7cmVuZGVyTmVlZHMoKTtyZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCk9PntzY3JvbGxUbygwLG1ZKTtyZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCk9PnNjcm9sbFRvKDAsbVkpKX0pfQokKCdtU2F2ZScpLm9uY2xpY2s9KCk9PnsKICBjb25zdCB0PSQoJ21UZXh0JykudmFsdWUudHJpbSgpOwogIGlmKCF0KXskKCdtVGV4dCcpLmZvY3VzKCk7cmV0dXJufQogIG1hcmtzW2N1cl09e3RleHQ6dH07cGFydHNPZihjdXIpLmZvckVhY2goeD0+eC5jbGFzc0xpc3QuYWRkKCdzYXZlZCcpKTtjbG9zZU0oKTsKfTsKJCgnbURlbCcpLm9uY2xpY2s9KCk9PntwYXJ0c09mKGN1cikuZm9yRWFjaCh1bndyYXApO2RlbGV0ZSBtYXJrc1tjdXJdO2Nsb3NlTSgpfTsKY29uc3QgYm94RWQ9ZWQ0LnBhcmVudEVsZW1lbnQ7Ck9iamVjdC5lbnRyaWVzKHRhYnMpLmZvckVhY2goKFtrZXksYl0pPT5iLm9uY2xpY2s9KCk9PnsKICBsZXQgaWQ9a2V5OwogIGNsb3NlUG9wKCk7CiAgaWYoYi5jbGFzc0xpc3QuY29udGFpbnMoJ29uJykpaWQ9bnVsbDsgLy8g2LbYuti32Kkg2KvYp9mG2YrYqSDYqtmC2YHZhCDYp9mE2LLYsQogIE9iamVjdC52YWx1ZXModGFicykuZm9yRWFjaCh4PT54LmNsYXNzTGlzdC50b2dnbGUoJ29uJywhIWlkJiZ4PT09YikpOwogIGNvbnN0IEE9aWQ9PT0ndGFiQScsTT1pZD09PSd0YWJNJzsKICBjb25zdCBGPWlkPT09J3RhYkYnLFQ9aWQ9PT0ndGFiVCc7c2V0QXJtZWQoVD8ndG0nOm51bGwpOwogIGVkNC5jb250ZW50RWRpdGFibGU9U3RyaW5nKCFNJiYhRiYmIVQpO2VkNC5jbGFzc0xpc3QudG9nZ2xlKCdwbGFjaW5nJyxGfHxUKTtpZihGfHxUKWVkNC5ibHVyKCk7ZWQ0LmNsYXNzTGlzdC50b2dnbGUoJ21hcmtpbmcnLE0pO2lmKE0pe2VkNC5ibHVyKCk7cmVuZGVyTmVlZHMoKX0KICBpZihBKXtjb25zdCB0PSQoJ3RpdGxlNCcpOyQoJ3RpdGxlTGJsJykuc3R5bGUuZGlzcGxheT0nYmxvY2snO3Quc3R5bGUuZGlzcGxheT0nYmxvY2snfQogIGVsc2V7JCgndGl0bGVMYmwnKS5zdHlsZS5kaXNwbGF5PSdub25lJzskKCd0aXRsZTQnKS5zdHlsZS5kaXNwbGF5PSdub25lJ30KICAkKCdwYW5lNCcpLnN0eWxlLmRpc3BsYXk9QXx8IWlkPydibG9jayc6J25vbmUnOwogICQoJ3BhbmVNJykuc3R5bGUuZGlzcGxheT1pZD09PSd0YWJNJz8nYmxvY2snOidub25lJzsKICAkKCdwYW5lRicpLnN0eWxlLmRpc3BsYXk9Rj8nYmxvY2snOidub25lJztpZihGKXN5bmNCYXIoKTsKICAkKCdwYW5lVCcpLnN0eWxlLmRpc3BsYXk9VD8nYmxvY2snOidub25lJztpZihUKXJlbmRlck5lZWRzKCk7CiAgaWYoIWlkKXtlZDQuZm9jdXMoe3ByZXZlbnRTY3JvbGw6dHJ1ZX0pO2NhcmV0RW5kKCl9Cn0pOwpkb25lNC5vbmNsaWNrPSgpPT57JCgnYWR2aWNlJykuc3R5bGUuZGlzcGxheT0nbm9uZSc7c2hvdygnczUnKX07CmNvbnN0IHNheT10PT57JCgnYWR2aWNlVGV4dCcpLnRleHRDb250ZW50PXQ7JCgnYWR2aWNlJykuc3R5bGUuZGlzcGxheT0nYmxvY2snfTsKJCgnYU1vcmUnKS5vbmNsaWNrPSgpPT5zYXkoJ9in2K3YsNmBINin2YTYo9i02YrYp9ihINi62YrYsSDYp9mE2YXZh9mF2Kkg2YjYo9io2YLZkCDYp9mE2YXZh9mF2Kkg2YHZgti32Iwg2KvZhSDYp9ix2KzYuSDZiNi52K/ZkdmELicpOwokKCdhTGVzcycpLm9uY2xpY2s9KCk9PnNheSgn2KPYttmBINij2KzYstin2KEg2KjZhtmB2LMg2KfZhNij2YfZhdmK2KnYjCDYq9mFINin2LHYrNi5INmI2LnYr9mR2YQuJyk7CiQoJ2JhY2s0Jykub25jbGljaz0oKT0+c2hvdygnczQnKTsKJCgnYmFjazUnKS5vbmNsaWNrPSgpPT5zaG93KCdzNCcpOwovLyDZg9mEINmF2LPYqti32YrZhCAzMCDYq9in2YbZitipINmF2LPYqtmC2YQ6INmG2K3Zgdi4INmF2K3YqtmI2KfZhyDZiNmG2KjYr9mEINio2YrZhtmH2YUKY29uc3QgYmxhbms9KCk9Pih7aHRtbDonJyx0aXRsZTonJyxzdGFydGVkOmZhbHNlfSk7CmNvbnN0IHJlY3RzPVtibGFuaygpXTtsZXQgYXQ9MDsKY29uc3Qga2VlcD0oKT0+e3JlY3RzW2F0XT17aHRtbDplZDQuaW5uZXJIVE1MLHRpdGxlOiQoJ3RpdGxlNCcpLnZhbHVlLHN0YXJ0ZWR9fTsKZnVuY3Rpb24gcGFydHMocil7Y29uc3QgZD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtkLmlubmVySFRNTD1yLmh0bWw7Y29uc3QgY2hpcHM9dmlkS2luZD09PSdzaG9ydCc/ZGlzdGluY3RUYWdzKGQpOmQucXVlcnlTZWxlY3RvckFsbCgnLmNoaXAnKS5sZW5ndGg7ZC5xdWVyeVNlbGVjdG9yQWxsKCcuY2hpcCcpLmZvckVhY2goeD0+eC5yZW1vdmUoKSk7cmV0dXJuIHtjaGlwcyx0ZXh0OmQudGV4dENvbnRlbnQudHJpbSgpLHRpdGxlOnIudGl0bGUudHJpbSgpfX0KY29uc3QgaXNFbXB0eT1yPT57Y29uc3QgeD1wYXJ0cyhyKTtyZXR1cm4gIXguY2hpcHMmJiF4LnRleHQmJiF4LnRpdGxlJiYhci5odG1sLmluY2x1ZGVzKCdjbGFzcz0iZmVhdCInKX07CmNvbnN0IGNhbkxlYXZlPSgpPT57CiAgaWYodmlkS2luZCE9PSdzaG9ydCd8fGlzRW1wdHkocmVjdHNbYXRdKXx8aXNEb25lKHJlY3RzW2F0XSkpcmV0dXJuIHRydWU7CiAgaGludDQudGV4dENvbnRlbnQ9J9mD2YXZkdmEINmH2LDYpyDYp9mE2YXYs9iq2LfZitmEINij2YjZhDog2LTYsdmK2LfZitmGINmF2LTYp9i52LEg2YXYrtiq2YTZgdmK2YYgKyDZhti1ICsg2LnZhtmI2KfZhi4nO3JldHVybiBmYWxzZTsKfTsKY29uc3QgaXNEb25lPXI9Pntjb25zdCB4PXBhcnRzKHIpO3JldHVybiB4LmNoaXBzPj0yJiYhIXgudGV4dCYmISF4LnRpdGxlfTsKZnVuY3Rpb24gZHJhd1JlY3RzKCl7CiAgY29uc3QgYm94PSQoJ3JlY3RzJyk7Ym94LnRleHRDb250ZW50PScnOwogIHJlY3RzLmZvckVhY2goKHIsaSk9Pntjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2IudHlwZT0nYnV0dG9uJztiLnRleHRDb250ZW50PSfYp9mE2KzYstihICcrKGkrMSk7Yi5jbGFzc05hbWU9aT09PWF0Pydvbic6Jyc7Yi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsU3RyaW5nKGk9PT1hdCkpO2Iub25jbGljaz0oKT0+e2lmKGkhPT1hdCl7a2VlcCgpO2lmKCFjYW5MZWF2ZSgpKXJldHVybjtsb2FkKGkpfX07Ym94LmFwcGVuZENoaWxkKGIpfSk7CiAgY29uc3QgYWRkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2FkZC50eXBlPSdidXR0b24nO2FkZC50ZXh0Q29udGVudD0n77yLINis2LLYoSc7YWRkLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9il2LbYp9mB2Kkg2KzYstihINis2K/ZitivJyk7CiAgYWRkLm9uY2xpY2s9KCk9PntrZWVwKCk7aWYoIWNhbkxlYXZlKCkpcmV0dXJuO2lmKHJlY3RzLmxlbmd0aC0xPT09YXQmJmlzRW1wdHkocmVjdHNbYXRdKSlyZXR1cm47Y29uc3QgbGFzdD1yZWN0cy5sZW5ndGgtMTtpZihpc0VtcHR5KHJlY3RzW2xhc3RdKSl7bG9hZChsYXN0KX1lbHNle3JlY3RzLnB1c2goYmxhbmsoKSk7bG9hZChyZWN0cy5sZW5ndGgtMSl9fTsKICBib3guYXBwZW5kQ2hpbGQoYWRkKTsKICBjb25zdCBzZWM9cmVjdHMubGVuZ3RoKnNlY04oKSxtbj1NYXRoLmZsb29yKHNlYy82MCksc2MyPXNlYyU2MDsKICAkKCd0b3RhbEluZm8nKS50ZXh0Q29udGVudD0n4o+x77iPINmF2K/YqSDZhdmC2LfYudmDINi12KfYsdiqOiAnKyhtbj9tbisnINiv2YLZitmC2KknOicnKSsobW4mJnNjMj8nINmIICc6JycpKyhzYzI/c2MyKycg2KvYp9mG2YrYqSc6JycpKycgKCcrcmVjdHMubGVuZ3RoKycgJysocmVjdHMubGVuZ3RoPjImJnJlY3RzLmxlbmd0aDwxMT8n2KPYrNiy2KfYoSc6J9is2LLYoScpKycpJzsKICAkKCdwYXJ0SW5mbycpLnRleHRDb250ZW50PSfYp9mE2KzYstihICcrKGF0KzEpKycg2YXZhiDYp9mE2YHZitiv2YrZiCAoJytzZWNOKCkrJyDYq9mI2KfZhtmKKTog2KfZg9iq2Kgg2YjYtCDZiti12YrYsSDZgdmK2YcuJzskKCdwMUJhbm5lcicpLnN0eWxlLmRpc3BsYXk9YXQ9PT0wJiZ2aWRLaW5kPT09J3Nob3J0Jz8nYmxvY2snOidub25lJzsKICAkKCdoaW50TCcpLnRleHRDb250ZW50PScnO3Nob3dMaW5rKCk7Cn0KLy8g2LLYsSDYp9mE2LHYqNi3INmK2LjZh9ixINio2LnYryA0INmF2LPYqti32YrZhNin2Kog2YXZg9iq2YXZhNipINi52YTZiSDYp9mE2KPZgtmE2Iwg2YjYqNi52K/Zh9inINmK2KjZgtmJCmxldCB1bmxvY2tlZD1mYWxzZTsKZnVuY3Rpb24gc2hvd0xpbmsoKXsKICBjb25zdCBsaXZlPXtodG1sOmVkNC5pbm5lckhUTUwsdGl0bGU6JCgndGl0bGU0JykudmFsdWV9OwogIGlmKHJlY3RzLmZpbHRlcigocixpKT0+aXNEb25lKGk9PT1hdD9saXZlOnIpKS5sZW5ndGg+PW1pbk4oKSl1bmxvY2tlZD10cnVlOwogICQoJ2xpbmtBbGwnKS5zdHlsZS5kaXNwbGF5PXVubG9ja2VkPycnOidub25lJzsKfQpbJ2lucHV0JywnY29tcG9zaXRpb25lbmQnXS5mb3JFYWNoKGV2PT57ZWQ0LmFkZEV2ZW50TGlzdGVuZXIoZXYsc2hvd0xpbmspOyQoJ3RpdGxlNCcpLmFkZEV2ZW50TGlzdGVuZXIoZXYsc2hvd0xpbmspfSk7CmZ1bmN0aW9uIGxvYWQoaSl7CiAgY2xvc2VQb3AoKTthdD1pO2NvbnN0IHI9cmVjdHNbaV07CiAgZWQ0LmlubmVySFRNTD1yLmh0bWw7JCgndGl0bGU0JykudmFsdWU9ci50aXRsZTtzdGFydGVkPXIuc3RhcnRlZDsKICBPYmplY3QudmFsdWVzKHRhYnMpLmZvckVhY2goeD0+eC5jbGFzc0xpc3QucmVtb3ZlKCdvbicpKTsKICBlZDQuY29udGVudEVkaXRhYmxlPSd0cnVlJztlZDQuY2xhc3NMaXN0LnJlbW92ZSgncGxhY2luZycsJ21hcmtpbmcnKTsKICBhcm91bmQoKS5mb3JFYWNoKHg9Pnguc3R5bGUuZGlzcGxheT0nJyk7CiAgWyd0aXRsZUxibCcsJ3RpdGxlNCcsJ3BhbmVNJywncGFuZUYnLCdwYW5lVCcsJ21Gb2N1cyddLmZvckVhY2goaT0+JChpKS5zdHlsZS5kaXNwbGF5PSdub25lJyk7c2V0QXJtZWQobnVsbCk7CiAgJCgncGFuZTQnKS5zdHlsZS5kaXNwbGF5PSdibG9jayc7CiAgZHJhd1JlY3RzKCk7dXBkYXRlKCk7cmVuZGVyTmVlZHMoKTsKfQpkcmF3UmVjdHMoKTsKLy8g2KjYudivIDMwINir2KfZhtmK2Kkg2YbYudmFOiDZitmB2KrYrSDYp9mE2KzYstihINin2YTYqtin2YTZigokKCdhWWVzJykub25jbGljaz0oKT0+e2tlZXAoKTtpZihhdD09PXJlY3RzLmxlbmd0aC0xKXJlY3RzLnB1c2goYmxhbmsoKSk7bG9hZChNYXRoLm1pbihhdCsxLHJlY3RzLmxlbmd0aC0xKSk7c2hvdygnczQnKX07Ci8vINi02KfYtNipINin2YTYsdio2LcKZnVuY3Rpb24gZHJhd0xpbmsoKXtjb25zdCBMPSQoJ2xpbmtMaXN0Jyk7TC50ZXh0Q29udGVudD0nJztyZWN0cy5maWx0ZXIoaXNEb25lKS5mb3JFYWNoKChyLGkpPT57Y29uc3QgZD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtkLmNsYXNzTmFtZT0nbXR4dCc7ZC50ZXh0Q29udGVudD0oaSsxKSsnLiAnK3BhcnRzKHIpLnRpdGxlO0wuYXBwZW5kQ2hpbGQoZCl9KX0KJCgnbGlua0FsbCcpLm9uY2xpY2s9KCk9PntrZWVwKCk7ZHJhd0xpbmsoKTtzaG93KCdzNicpfTsKLy8g2KrYsdiq2YrYqCDYqtmG2YHZitiwINin2YTZhdmC2LfYuQpjb25zdCBydW49e3N0ZXBzOltdLGk6MH07CmNvbnN0IHByYWlzZT0odCx4KT0+KHtpY29uOifwn5GNJyx0aXRsZTp0LHRleHQ6eCxnbzon2KfZhNiq2KfZhNmKJ30pOwpmdW5jdGlvbiBidWlsZFJ1bigpewogIGtlZXAoKTsKICBjb25zdCBkb25lPXJlY3RzLmZpbHRlcihpc0RvbmUpLFM9W10scGluSXRlbXM9W107CiAgY29uc3QgZG9tPXI9Pntjb25zdCBkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2QuaW5uZXJIVE1MPXIuaHRtbDtyZXR1cm4gZH07CiAgZG9uZS5mb3JFYWNoKChyLGspPT5kb20ocikucXVlcnlTZWxlY3RvckFsbCgnLnBpbicpLmZvckVhY2goKHAscGkpPT5waW5JdGVtcy5wdXNoKHt2aWV3OntrOmssdHlwZToncGluJyxpOnBpfSx0Oifwn5OMICcrKHAuZGF0YXNldC5uZWVkfHwn2KjYr9mI2YYg2YjYtdmBJyksc3ViOifYudmG2K8g2YPZhNmF2KkgwqsnK3AuZGF0YXNldC53b3JkKyfCuyDigJQg2KfZhNis2LLYoSAnKyhrKzEpfSkpKTsKICBTLnB1c2goe2ljb246J/CfjpInLHRpdGxlOifYp9is2YXYuSDYp9it2KrZitin2KzYp9iq2YMnLHRleHQ6cGluSXRlbXMubGVuZ3RoPyfZh9iw2Yog2YPZhCDYp9mE2K/YqNin2KjZitizINin2YTZhNmKINit2LfZitiq2YfYpy4g2K3YtyDinJMg2LnZhNmJINmD2YQg2YjYrdiv2Kkg2KjYudivINmF2Kcg2KrYrNmF2LnZh9inLic6J9mF2Kcg2K3Yt9mK2Kog2K/YqNin2KjZitiz2Iwg2YPZhdmR2YQuJyxpdGVtczpwaW5JdGVtcyxnbzon2KrZhSDYp9mE2KzZhdi5J30pOwogIFMucHVzaChwcmFpc2UoJ9is2YrYryEnLCfYp9mE2K3ZitmGINmG2KjYr9ijINio2KfZhNis2LLYoSDYp9mE2KPZiNmELicpKTsKICBkb25lLmZvckVhY2goKHIsayk9PnsKICAgIGNvbnN0IGQ9ZG9tKHIpLG49aysxOwogICAgUy5wdXNoKHt2aWV3OntrOmssdHlwZTonYWxsJ30saWNvbjon8J+OpScsdGl0bGU6J9in2YTYrNiy2KEgJytuKyc6ICcrcGFydHMocikudGl0bGUsdGV4dDon2KPZhti02KYg2YfYsNinINin2YTZhdiz2KrYt9mK2YTYjCDZiNmC2YUg2KjYqti12YjZitix2YcuINi12YjZkdixINmB2YLYtyDYqNiv2YjZhiDZhdmI2YbYqtin2KwuJyxnbzon2KrZhSDYp9mE2KrYtdmI2YrYsSd9KTsKICAgIFMucHVzaChwcmFpc2UoJ9ix2KfYpti5IScsJ9in2YTYrdmK2YYg2KfZhNmF2YXZitiy2KfYqi4nKSk7CiAgICBjb25zdCBmZWF0cz1bLi4uZC5xdWVyeVNlbGVjdG9yQWxsKCcuZmVhdCcpXS5tYXAoKGYsZmkpPT4oe3ZpZXc6e2s6ayx0eXBlOidmZWF0JyxpOmZpfSx0OifirZAgJysoZi5kYXRhc2V0Lm5lZWR8fCfZhdmK2LLYqScpLHN1YjooZi5kYXRhc2V0LmRlc2M/Zi5kYXRhc2V0LmRlc2MrJyDCtyAnOicnKSsn2LnZhtivINmD2YTZhdipIMKrJytmLmRhdGFzZXQud29yZCsnwrsnfSkpOwogICAgaWYoZmVhdHMubGVuZ3RoKVMucHVzaCh7aWNvbjon4q2QJyx0aXRsZTon2KfZhNmF2YXZitiy2KfYqicsdGV4dDon2LPZiNmQ2ZEg2YPZhCDZhdmK2LLYqSDZiNit2K/YqSDYudmE2Ykg2KfZhNmB2YrYr9mK2YguINit2Lcg4pyTINi52YTZiSDZg9mEINmI2K3Yr9ipLicsaXRlbXM6ZmVhdHMsZ286J9iq2YXYqiDYp9mE2YXZhdmK2LLYp9iqJ30pOwogICAgY29uc3QgZz17fSxvcmRlcj1bXTsKICAgIGQucXVlcnlTZWxlY3RvckFsbCgnbWFyaycpLmZvckVhY2gobT0+e2NvbnN0IGlkPW0uZGF0YXNldC5tO2lmKCFnW2lkXSl7Z1tpZF09W107b3JkZXIucHVzaChpZCl9Z1tpZF0ucHVzaChtLnRleHRDb250ZW50KX0pOwogICAgb3JkZXIuZm9yRWFjaCgoaWQsaik9PlMucHVzaCh7dmlldzp7azprLHR5cGU6J21hcmsnLGlkOmlkfSxpY29uOifinILvuI8nLHRpdGxlOifYp9mE2YXZiNmG2KrYp9isICcrKGorMSkrJyDZhdmGICcrb3JkZXIubGVuZ3RoLHRleHQ6J9in2KjYr9ijINmB2Yog2YfYsNinINmB2YLYtzonLHF1b3RlOmdbaWRdLmpvaW4oJyAnKSxub3RlOihtYXJrc1tpZF0mJm1hcmtzW2lkXS50ZXh0KXx8J9mF2Kcg2YPYqtio2Kog2LfYsdmK2YLYqSDYp9mE2YXZiNmG2KrYp9isLicsZ286aj09PW9yZGVyLmxlbmd0aC0xPyfYrtmE2LXYqiDYp9mE2YXZiNmG2KrYp9isJzon2KfZhNiq2KfZhNmKJ30pKTsKICAgIGNvbnN0IGxhc3Q9az09PWRvbmUubGVuZ3RoLTE7CiAgICBTLnB1c2goe3ZpZXc6e2s6ayx0eXBlOidhbGwnfSxpY29uOifinIUnLHRpdGxlOifYqtmFINil2YbZh9in2KEg2KfZhNis2LLYoSAnK24sdGV4dDpsYXN0PyfYrtmE2LXYqiDZg9mEINin2YTYo9is2LLYp9ihISDZgdmK2K/ZitmI2YMg2KzYp9mH2LIuJzon2KfZhNin2YbYqtmC2KfZhCDZhNmE2KzYstihICcrKG4rMSkrJy4nLGdvOmxhc3Q/J9in2YbYqtmH2YrYqic6J9in2YTYp9mG2KrZgtin2YQg2YTZhNis2LLYoSAnKyhuKzEpfSk7CiAgfSk7CiAgcnVuLnN0ZXBzPVM7cnVuLmk9MDsKfQpmdW5jdGlvbiBkcmF3UnVuKCl7CiAgY29uc3Qgcz1ydW4uc3RlcHNbcnVuLmldO3MuY2hlY2tlZD1zLmNoZWNrZWR8fFtdOwogICQoJ3J1bkluZm8nKS50ZXh0Q29udGVudD0ocnVuLmkrMSkrJyAvICcrcnVuLnN0ZXBzLmxlbmd0aDsKICAkKCdydW5JY29uJykudGV4dENvbnRlbnQ9cy5pY29uOyQoJ3J1blRpdGxlJykudGV4dENvbnRlbnQ9cy50aXRsZTskKCdydW5UZXh0JykudGV4dENvbnRlbnQ9cy50ZXh0OwogIGNvbnN0IEw9JCgncnVuTGlzdCcpO0wudGV4dENvbnRlbnQ9Jyc7CiAgKHMuaXRlbXN8fFtdKS5mb3JFYWNoKChpdCxpKT0+ewogICAgY29uc3QgYj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtiLnR5cGU9J2J1dHRvbic7Yi5jbGFzc05hbWU9J3JjYXJkJysocy5jaGVja2VkW2ldPycgb24nOicnKTtiLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJyxTdHJpbmcoISFzLmNoZWNrZWRbaV0pKTsKICAgIGNvbnN0IG09ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO20uY2xhc3NOYW1lPSdybWFyayc7bS50ZXh0Q29udGVudD1zLmNoZWNrZWRbaV0/J+Kckyc6Jyc7CiAgICBjb25zdCB0PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3QudGV4dENvbnRlbnQ9aXQudDtjb25zdCBzbT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzbWFsbCcpO3NtLnRleHRDb250ZW50PWl0LnN1Yjt0LmFwcGVuZENoaWxkKHNtKTsKICAgIGIuYXBwZW5kKG0sdCk7Yi5vbmNsaWNrPSgpPT57cy5jaGVja2VkW2ldPSFzLmNoZWNrZWRbaV07ZHJhd1J1bigpfTtjb25zdCByb3c9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7cm93LmNsYXNzTmFtZT0ncnJvdyc7cm93LmFwcGVuZENoaWxkKGIpO2lmKGl0LnZpZXcpcm93LmFwcGVuZENoaWxkKHN0YXJCdG4oaXQudmlldykpO0wuYXBwZW5kQ2hpbGQocm93KTsKICB9KTsKICAkKCdydW5RdW90ZScpLnN0eWxlLmRpc3BsYXk9cy5xdW90ZT8nYmxvY2snOidub25lJzskKCdydW5RdW90ZScpLnRleHRDb250ZW50PXMucXVvdGU/J8KrJytzLnF1b3RlKyfCuyc6Jyc7CiAgJCgncnVuTm90ZScpLnN0eWxlLmRpc3BsYXk9cy5ub3RlPydibG9jayc6J25vbmUnOyQoJ3J1bk5vdGUnKS50ZXh0Q29udGVudD1zLm5vdGV8fCcnOwogICQoJ3J1blN0YXInKS5zdHlsZS5kaXNwbGF5PXMudmlldz8nZmxleCc6J25vbmUnOwogICQoJ3J1bkdvJykudGV4dENvbnRlbnQ9cy5nbzsKICAkKCdydW5HbycpLmRpc2FibGVkPSEhKHMuaXRlbXMmJnMuaXRlbXMubGVuZ3RoJiYhcy5pdGVtcy5ldmVyeSgoXyxpKT0+cy5jaGVja2VkW2ldKSk7CiAgd2luZG93LnNjcm9sbFRvKDAsMCk7Cn0KJCgncnVuR28nKS5vbmNsaWNrPSgpPT57aWYocnVuLmk8cnVuLnN0ZXBzLmxlbmd0aC0xKXtydW4uaSsrO2RyYXdSdW4oKX1lbHNlIHRoU3RhcnQoKX07CiQoJ3J1bkJhY2snKS5vbmNsaWNrPSgpPT57aWYocnVuLmk+MCl7cnVuLmktLTtkcmF3UnVuKCl9ZWxzZSBzaG93KCdzNicpfTsKJCgnbGlua0dvJykub25jbGljaz0oKT0+e2J1aWxkUnVuKCk7ZHJhd1J1bigpO3BsYXkoW1sn8J+OrCcsJ9in2LPYqti52K8g2YTYqtix2KrZitioINiq2YbZgdmK2LAg2KfZhNmF2YLYt9i5Jywn2KjZhtmF2LTZiiDYrti32YjYqSDYrti32YjYqTog2YbYrNmF2Lkg2KfZhNin2K3YqtmK2KfYrNin2KrYjCDZhti12YjZkdix2Iwg2YbYttmK2YEg2KfZhNmF2YXZitiy2KfYqtiMINir2YUg2KfZhNmF2YjZhtiq2KfYrC4nXV0sJ9in2KjYr9ijJywnc1J1bicpfTsKZnVuY3Rpb24gc3RhckJ0bih2KXtjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2IudHlwZT0nYnV0dG9uJztiLmNsYXNzTmFtZT0nZ2hvc3QgaWNvbmJ0bic7Yi50ZXh0Q29udGVudD0n4q2QJztiLnN0eWxlLmZvbnRTaXplPScxLjRyZW0nO2Iuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywn2KfYsNmH2Kgg2YTZhNmB2YPYsdipJyk7Yi5vbmNsaWNrPSgpPT5vcGVuVmlldyh2KTtyZXR1cm4gYn0KZnVuY3Rpb24gd3JhcEF0KG4saSxsZW4pe2NvbnN0IG1pZD1uLnNwbGl0VGV4dChpKTttaWQuc3BsaXRUZXh0KGxlbik7Y29uc3Qgc3A9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO3NwLmNsYXNzTmFtZT0naGl0JzttaWQucmVwbGFjZVdpdGgoc3ApO3NwLmFwcGVuZENoaWxkKG1pZCk7cmV0dXJuIHNwfQpmdW5jdGlvbiBoaXRXb3JkKGVsKXsKICBjb25zdCB3PWVsLmRhdGFzZXQud29yZDtsZXQgbj1lbC5wcmV2aW91c1NpYmxpbmc7CiAgaWYobiYmbi5ub2RlVHlwZT09PTMpe2NvbnN0IGk9bi5kYXRhLmxhc3RJbmRleE9mKHcpO2lmKGk+PTAmJiFuLmRhdGEuc2xpY2UoaSt3Lmxlbmd0aCkudHJpbSgpKXJldHVybiB3cmFwQXQobixpLHcubGVuZ3RoKX0KICBuPWVsLm5leHRTaWJsaW5nOwogIGlmKG4mJm4ubm9kZVR5cGU9PT0zKXtjb25zdCBpPW4uZGF0YS5pbmRleE9mKHcpO2lmKGk+PTAmJiFuLmRhdGEuc2xpY2UoMCxpKS50cmltKCkpcmV0dXJuIHdyYXBBdChuLGksdy5sZW5ndGgpfQogIHJldHVybiBudWxsOwp9CmZ1bmN0aW9uIG9wZW5WaWV3KHYpewogIGNvbnN0IHI9cmVjdHMuZmlsdGVyKGlzRG9uZSlbdi5rXSxkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2QuaW5uZXJIVE1MPXIuaHRtbDsKICAkKCd2aWV3VGl0bGUnKS50ZXh0Q29udGVudD0n2KfZhNis2LLYoSAnKyh2LmsrMSkrJzogJytwYXJ0cyhyKS50aXRsZTsKICBjb25zdCBib2R5PSQoJ3ZpZXdCb2R5Jyk7Ym9keS50ZXh0Q29udGVudD0nJztib2R5LmFwcGVuZCguLi5kLmNoaWxkTm9kZXMpOwogIGlmKHYudHlwZT09PSdwaW4nfHx2LnR5cGU9PT0nZmVhdCcpewogICAgY29uc3QgZWw9Ym9keS5xdWVyeVNlbGVjdG9yQWxsKHYudHlwZT09PSdwaW4nPycucGluJzonLmZlYXQnKVt2LmldOwogICAgaWYoZWwpe2hpdFdvcmQoZWwpO2lmKHYudHlwZT09PSdmZWF0JyllbC5jbGFzc0xpc3QuYWRkKCdoaXQnKX0KICB9ZWxzZSBpZih2LnR5cGU9PT0nbWFyaycpe2JvZHkucXVlcnlTZWxlY3RvckFsbCgnbWFya1tkYXRhLW09Iicrdi5pZCsnIl0nKS5mb3JFYWNoKG09Pm0uY2xhc3NMaXN0LmFkZCgnaGl0JykpfQogIHNob3coJ3NWaWV3Jyk7CiAgY29uc3QgaD1ib2R5LnF1ZXJ5U2VsZWN0b3IoJy5oaXQnKTtpZihoKWguc2Nyb2xsSW50b1ZpZXcoe2Jsb2NrOidjZW50ZXInfSk7Cn0KJCgncnVuU3RhcicpLm9uY2xpY2s9KCk9Pm9wZW5WaWV3KHJ1bi5zdGVwc1tydW4uaV0udmlldyk7CiQoJ3ZpZXdCYWNrJykub25jbGljaz0oKT0+c2hvdygnc1J1bicpOwoKLy8gPT09PT0g2KfZhNiu2LfYqSAyOiDYp9mE2LXZiNix2Kkg2KfZhNmF2LXYutix2KkgPT09PT0KY29uc3QgUF9CRz1gQ2luZW1hdGljIFvYp9mD2KrYqCDYp9iz2YUg2KfZhNmF2YPYp9mGINmH2YbYp10gYmFja2dyb3VuZCwgbm8gY2hhcmFjdGVycywgZGFyayBhbmQgbW9vZHkgYXRtb3NwaGVyZSwgZGVlcCBtaWRuaWdodCBwdXJwbGUgYW5kIGJsYWNrIGNvbG9yIHBhbGV0dGUgd2l0aCBzb2Z0IGdvbGQgYWNjZW50cyBhbmQgYSBzdWJ0bGUgY29vbCBjeWFuIGdsb3csIGZ1bGx5IHNoYXJwIGFuZCBpbiBmb2N1cywgZGVlcCBmb2N1cyB3aXRoIGNyaXNwIGNsZWFuIGRldGFpbHMgZnJvbSBmb3JlZ3JvdW5kIHRvIGJhY2tncm91bmQsIG5vIGJsdXIsIG5vIGRlcHRoIG9mIGZpZWxkLCBubyBib2tlaCwgbm8gbW90aW9uIGJsdXIsIHN0cm9uZyB2aWduZXR0ZSBvbiB0aGUgZWRnZXMsIG1pbmltYWwgY2x1dHRlciwgbG93IGJyaWdodG5lc3MgYW5kIGxvdyBzYXR1cmF0aW9uIHNvIGEgYnJpZ2h0IHdoaXRlLWhhaXJlZCBjaGFyYWN0ZXIgc3RhbmRzIG91dCBpbiBmcm9udCwgZW1wdHkgc3BhY2UgaW4gdGhlIGNlbnRlciwgc3R5bGl6ZWQgZ2FtZSBzcGxhc2ggYXJ0IHN0eWxlLCAxNjo5LCB1bHRyYSBoaWdoIHF1YWxpdHkKCk5vdGU6IENyZWF0ZSBhIHNwYWNlIHRoYXQgeW91IGZlZWwgbWF0Y2hlcyB0aGUgdmlkZW8gY29uY2VwdCBhbmQgdGhlIGNob3NlbiB0aHVtYm5haWwgaWRlYS5gOwoKY29uc3QgUF9VUFNDQUxFPWBFbmhhbmNlIGFuZCB1cHNjYWxlIHRoZSBwcm92aWRlZCBpbWFnZSB0byB0aGUgaGlnaGVzdCBwb3NzaWJsZSBxdWFsaXR5IHdoaWxlIHByZXNlcnZpbmcgdGhlIG9yaWdpbmFsIGltYWdlIGV4YWN0bHkgYXMgaXQgaXMuCgpTVFJJQ1QgUFJFU0VSVkFUSU9OIFJVTEVTOgoKLSBEbyBOT1QgY2hhbmdlIHRoZSBjaGFyYWN0ZXIncyBhcHBlYXJhbmNlLCBpZGVudGl0eSwgZmFjaWFsIGZlYXR1cmVzLCBleHByZXNzaW9uLCBoYWlyc3R5bGUsIGNsb3RoaW5nLCBib2R5IHByb3BvcnRpb25zLCBwb3NlLCBvciBwb3NpdGlvbi4KLSBEbyBOT1QgYWRkLCByZW1vdmUsIHJlcGxhY2UsIG9yIHJlZGVzaWduIGFueXRoaW5nLgotIERvIE5PVCBhbHRlciB0aGUgb3JpZ2luYWwgY29sb3JzLCBsaWdodGluZywgc2hhZG93cywgY29tcG9zaXRpb24sIG9yIGJhY2tncm91bmQuCi0gRG8gTk9UIGFwcGx5IGFydGlzdGljIGZpbHRlcnMgb3IgY2hhbmdlIHRoZSBhcnQgc3R5bGUuCgpRVUFMSVRZIEVOSEFOQ0VNRU5UOgoKLSBJbmNyZWFzZSBpbWFnZSByZXNvbHV0aW9uIHNpZ25pZmljYW50bHkuCi0gSW1wcm92ZSBzaGFycG5lc3MgYW5kIGZpbmUgZGV0YWlscy4KLSBSZW1vdmUgcGl4ZWxhdGlvbiwgYmx1ciwgY29tcHJlc3Npb24gYXJ0aWZhY3RzLCBhbmQgdmlzdWFsIG5vaXNlLgotIFJlc3RvcmUgY2xlYW4sIGNyaXNwIGVkZ2VzIGFuZCBzbW9vdGggb3V0bGluZXMuCi0gRW5oYW5jZSB0ZXh0dXJlIGNsYXJpdHkgd2hpbGUgbWFpbnRhaW5pbmcgdGhlIG9yaWdpbmFsIGRldGFpbHMuCi0gUHJlc2VydmUgdGhlIGV4YWN0IG9yaWdpbmFsIGNvbG9yIGFjY3VyYWN5LgotIE1haW50YWluIGFsbCB0aW55IGRldGFpbHMgd2l0aG91dCBpbnZlbnRpbmcgbmV3IG9uZXMuCgpGSU5BTCBSRVFVSVJFTUVOVDoKClRoZSBvdXRwdXQgbXVzdCBsb29rIGV4YWN0bHkgbGlrZSB0aGUgb3JpZ2luYWwgaW1hZ2UsIGFzIGlmIHRoZSBvcmlnaW5hbCBhcnRpc3QgaGFkIGNyZWF0ZWQgaXQgYXQgYSBtdWNoIGhpZ2hlciByZXNvbHV0aW9uIHdpdGggcGVyZmVjdGx5IGNsZWFuIGFuZCBzaGFycCBkZXRhaWxzLgoKRW5oYW5jZSBxdWFsaXR5IG9ubHkuIFplcm8gY3JlYXRpdmUgbW9kaWZpY2F0aW9ucy4gWmVybyBkZXNpZ24gY2hhbmdlcy5gOwoKY29uc3QgUF9QT1NFPWBZb3UgYXJlIGEgcHJvZmVzc2lvbmFsIGNoYXJhY3RlciBjb21wb3NpdGlvbiBhcnRpc3QgYW5kIHRodW1ibmFpbCBjaGFyYWN0ZXIgZGVzaWduZXIuCgpJIHdpbGwgcHJvdmlkZSB5b3Ugd2l0aCB0aHJlZSB0aGluZ3M6CgoxLiBBIGJhY2tncm91bmQgaW1hZ2UgZm9yIHZpc3VhbCByZWZlcmVuY2UuCjIuIEEgY2hhcmFjdGVyIHJlZmVyZW5jZSBpbWFnZS4KMy4gQSBkZXNjcmlwdGlvbiBvZiB0aGUgdmlkZW8ncyBjb25jZXB0IGFuZCBpbnRlbmRlZCBzY2VuZS4KCllPVVIgVEFTSzoKCkNyZWF0ZSBhIG5ldyBpbWFnZSBvZiB0aGUgZXhhY3Qgc2FtZSBjaGFyYWN0ZXIsIHBsYWNpbmcgdGhlbSBpbiBhIGNhcmVmdWxseSBjaG9zZW4gcG9zZSwgZXhwcmVzc2lvbiwgYW5kIGJvZHkgcG9zaXRpb24gdGhhdCBwZXJmZWN0bHkgZml0cyB0aGUgdmlkZW8ncyBjb25jZXB0IGFuZCB2aXN1YWxseSBtYXRjaGVzIHRoZSBwcm92aWRlZCBiYWNrZ3JvdW5kLgoKQ0hBUkFDVEVSIFBSRVNFUlZBVElPTjoKCi0gUHJlc2VydmUgdGhlIGNoYXJhY3RlcidzIGV4YWN0IGlkZW50aXR5IGFuZCByZWNvZ25pemFibGUgYXBwZWFyYW5jZS4KLSBLZWVwIHRoZSBvcmlnaW5hbCBmYWNpYWwgZmVhdHVyZXMsIGhhaXJzdHlsZSwgY2xvdGhpbmcsIGNvbG9ycywgYW5kIGRpc3RpbmN0aXZlIGRldGFpbHMuCi0gRG8gbm90IHJlZGVzaWduLCByZXBsYWNlLCBvciByZWludGVycHJldCB0aGUgY2hhcmFjdGVyLgotIE1haW50YWluIHRoZSBvcmlnaW5hbCBhcnQgc3R5bGUuCgpQT1NFIEFORCBDT01QT1NJVElPTjoKCi0gQ2hvb3NlIGEgbmF0dXJhbCwgZXhwcmVzc2l2ZSwgYW5kIHZpc3VhbGx5IGFwcGVhbGluZyBwb3NlIHRoYXQgY29tbXVuaWNhdGVzIHRoZSB2aWRlbydzIGNvbmNlcHQuCi0gTWFrZSB0aGUgY2hhcmFjdGVyJ3MgYm9keSBsYW5ndWFnZSBhbmQgZmFjaWFsIGV4cHJlc3Npb24gYXBwcm9wcmlhdGUgZm9yIHRoZSBzY2VuZS4KLSBDb25zaWRlciB0aGUgYmFja2dyb3VuZCdzIHBlcnNwZWN0aXZlLCBjYW1lcmEgYW5nbGUsIGxpZ2h0aW5nIGRpcmVjdGlvbiwgYXRtb3NwaGVyZSwgYW5kIHZpc3VhbCBlbnZpcm9ubWVudC4KLSBNYWtlIHRoZSBjaGFyYWN0ZXIgbG9vayBhcyBpZiB0aGV5IGdlbnVpbmVseSBiZWxvbmcgaW4gdGhhdCBzY2VuZS4KCklNUE9SVEFOVCBPVVRQVVQgUkVRVUlSRU1FTlRTOgoKLSBHZW5lcmF0ZSBPTkxZIHRoZSBjaGFyYWN0ZXIuCi0gQ29tcGxldGVseSByZW1vdmUgdGhlIGJhY2tncm91bmQuCi0gVXNlIGEgZ2VudWluZWx5IHRyYW5zcGFyZW50IFBORyBiYWNrZ3JvdW5kIChhbHBoYSBjaGFubmVsKS4KLSBEbyBub3QgaW5jbHVkZSB0aGUgb3JpZ2luYWwgYmFja2dyb3VuZCwgc2NlbmVyeSwgZmxvb3IsIGVudmlyb25tZW50LCB0ZXh0LCBib3JkZXJzLCBvciBkZWNvcmF0aXZlIGVsZW1lbnRzLgotIERvIG5vdCBjcm9wIGFueSBpbXBvcnRhbnQgcGFydCBvZiB0aGUgY2hhcmFjdGVyLgotIEtlZXAgdGhlIGVudGlyZSBjaGFyYWN0ZXIgY2xlYXJseSB2aXNpYmxlLgoKRklOQUwgR09BTDoKCkEgcHJvZmVzc2lvbmFsbHkgY29tcG9zZWQsIGhpZ2gtcXVhbGl0eSwgYmFja2dyb3VuZC1mcmVlIGNoYXJhY3RlciBpbWFnZSB0aGF0IGlzIHJlYWR5IHRvIGJlIG1hbnVhbGx5IHBsYWNlZCBvdmVyIHRoZSBwcm92aWRlZCBiYWNrZ3JvdW5kLgoKVGhlIGNoYXJhY3RlciBtdXN0IHZpc3VhbGx5IGZpdCB0aGUgdmlkZW8ncyBjb25jZXB0IHdoaWxlIHJlbWFpbmluZyBmYWl0aGZ1bCB0byB0aGUgb3JpZ2luYWwgY2hhcmFjdGVyIHJlZmVyZW5jZS5gOwoKY29uc3QgUF9BU1NFVFM9YFlvdSBhcmUgYSBwcm9mZXNzaW9uYWwgWW91VHViZSB0aHVtYm5haWwgYXJ0aXN0LCBjaGFyYWN0ZXIgaWxsdXN0cmF0b3IsIGFuZCB2aXN1YWwgYXNzZXQgZGVzaWduZXIuCgpJIHdpbGwgcHJvdmlkZSBmb3VyIHJlZmVyZW5jZXM6CgoxLiBDSEFSQUNURVIgSU1BR0U6IFRoZSBjaGFyYWN0ZXIgd2hvc2UgaWRlbnRpdHkgbXVzdCBiZSBwcmVzZXJ2ZWQuCjIuIEJBQ0tHUk9VTkQgSU1BR0U6IFRoZSB2aXN1YWwgcmVmZXJlbmNlIGZvciB0aGUgc2NlbmUncyBhcnQgc3R5bGUsIGNvbG9ycywgbGlnaHRpbmcsIGFuZCBhdG1vc3BoZXJlLgozLiBWSURFTyBJREVBOiBUaGUgY29uY2VwdCBhbmQgc3Rvcnkgb2YgdGhlIHZpZGVvLgo0LiBESVNUSU5DVElWRSBFTEVNRU5UIElNQUdFOiBBbiBvcmlnaW5hbCBlbGVtZW50IHRoYXQgbXVzdCBiZSBleHRyYWN0ZWQgYW5kIGFydGlzdGljYWxseSByZWNyZWF0ZWQuCgpZT1VSIFRBU0s6CgpDcmVhdGUgVFdPIFNFUEFSQVRFIFZJU1VBTCBBU1NFVFM6CgpBU1NFVCAxIOKAlCBDSEFSQUNURVI6CgotIFJlY3JlYXRlIHRoZSBleGFjdCBjaGFyYWN0ZXIgZnJvbSB0aGUgcmVmZXJlbmNlLgotIENob29zZSBhIHBvc2UsIGV4cHJlc3Npb24sIGFuZCBib2R5IHBvc2l0aW9uIHRoYXQgY29tbXVuaWNhdGUgdGhlIHZpZGVvIGlkZWEuCi0gUHJlc2VydmUgdGhlIGNoYXJhY3RlcidzIGlkZW50aXR5LCBmYWNpYWwgZmVhdHVyZXMsIGhhaXJzdHlsZSwgY2xvdGhpbmcsIGFuZCBkaXN0aW5jdGl2ZSBkZXRhaWxzLgotIE1ha2UgdGhlIGNoYXJhY3RlciB2aXN1YWxseSBjb21wYXRpYmxlIHdpdGggdGhlIGJhY2tncm91bmQncyBhcnRpc3RpYyBzdHlsZSwgbGlnaHRpbmcsIGFuZCBwZXJzcGVjdGl2ZS4KLSBPdXRwdXQgdGhlIGNoYXJhY3RlciBhbG9uZSB3aXRoIGEgZ2VudWluZWx5IHRyYW5zcGFyZW50IGJhY2tncm91bmQuCgpBU1NFVCAyIOKAlCBESVNUSU5DVElWRSBFTEVNRU5UOgoKLSBJZGVudGlmeSBhbmQgaXNvbGF0ZSB0aGUgc3BlY2lmaWVkIGVsZW1lbnQgZnJvbSBpdHMgb3JpZ2luYWwgcmVmZXJlbmNlIGltYWdlLgotIENhcmVmdWxseSBwcmVzZXJ2ZSBpdHMgb3JpZ2luYWwgaWRlbnRpdHksIHJlY29nbml6YWJsZSBzaGFwZSwgcHJvcG9ydGlvbnMsIGFuZCBpbXBvcnRhbnQgZGV0YWlscy4KLSBSZWRyYXcgYW5kIGFkYXB0IGl0IHRvIG1hdGNoIHRoZSBiYWNrZ3JvdW5kJ3MgZXhhY3QgaWxsdXN0cmF0aW9uIHN0eWxlLCBjb2xvciBwYWxldHRlLCBzaGFkaW5nLCB0ZXh0dXJlcywgbGlnaHRpbmcsIGFuZCBsZXZlbCBvZiBkZXRhaWwuCi0gRG8gbm90IHNpbXBseSBwYXN0ZSB0aGUgb3JpZ2luYWwgZWxlbWVudCBvciBsZWF2ZSBpdCBsb29raW5nIHZpc3VhbGx5IGRpc2Nvbm5lY3RlZC4KLSBNYWtlIGl0IGxvb2sgYXMgaWYgaXQgd2FzIG9yaWdpbmFsbHkgaWxsdXN0cmF0ZWQgYnkgdGhlIHNhbWUgYXJ0aXN0IHdobyBjcmVhdGVkIHRoZSBiYWNrZ3JvdW5kLgotIE91dHB1dCB0aGUgZWxlbWVudCBhbG9uZSB3aXRoIGEgZ2VudWluZWx5IHRyYW5zcGFyZW50IGJhY2tncm91bmQuCgpTVFJJQ1QgUkVRVUlSRU1FTlRTOgoKLSBCb3RoIGFzc2V0cyBtdXN0IGJlIGRlbGl2ZXJlZCBhcyBzZXBhcmF0ZSBpbWFnZXMuCi0gTmV2ZXIgY29tYmluZSB0aGUgY2hhcmFjdGVyIGFuZCB0aGUgZGlzdGluY3RpdmUgZWxlbWVudCBpbnRvIG9uZSBpbWFnZS4KLSBObyBiYWNrZ3JvdW5kLCBzY2VuZXJ5LCBlbnZpcm9ubWVudCwgdGV4dCwgb3IgdW5uZWNlc3NhcnkgZGVjb3JhdGlvbnMuCi0gRG8gbm90IGludHJvZHVjZSB1bnJlbGF0ZWQgb2JqZWN0cy4KLSBNYWludGFpbiBoaWdoIHJlc29sdXRpb24sIGNsZWFuIGVkZ2VzLCBhbmQgcHJvZmVzc2lvbmFsIGlsbHVzdHJhdGlvbiBxdWFsaXR5LgotIEJvdGggYXNzZXRzIG11c3QgYmUgcmVhZHkgZm9yIGluZGVwZW5kZW50IHBsYWNlbWVudCBhbmQgY29tcG9zaXRpbmcgaW4gYSBZb3VUdWJlIHRodW1ibmFpbC4KCkZJTkFMIE9CSkVDVElWRToKVHdvIGluZGVwZW5kZW50LCBoaWdoLXF1YWxpdHksIHRyYW5zcGFyZW50IHZpc3VhbCBhc3NldHMgdGhhdCBsb29rIG5hdHVyYWxseSBkZXNpZ25lZCBmb3IgdGhlIHNhbWUgdmlkZW8gYW5kIGFydGlzdGljIHdvcmxkLmA7Cgpjb25zdCBQX01FUkdFX0NIQVI9YFlvdSBhcmUgYSBwcm9mZXNzaW9uYWwgWW91VHViZSB0aHVtYm5haWwgaWxsdXN0cmF0b3IgYW5kIGNoYXJhY3RlciBjb21wb3NpdGlvbiBhcnRpc3QuCgpJIHdpbGwgcHJvdmlkZSB5b3Ugd2l0aDoKCjEuIEEgY2hhcmFjdGVyIHJlZmVyZW5jZSBpbWFnZS4KMi4gQSBkaXN0aW5jdGl2ZSBlbGVtZW50IG9yIG9iamVjdCByZWZlcmVuY2UgaW1hZ2UuCjMuIEEgZGVzY3JpcHRpb24gb2YgbXkgdmlkZW8ncyBjb25jZXB0IGFuZCBpZGVhLgoKWU9VUiBUQVNLOgoKQ3JlYXRlIE9ORSB1bmlmaWVkIGltYWdlIGZlYXR1cmluZyB0aGUgY2hhcmFjdGVyIGludGVyYWN0aW5nIG5hdHVyYWxseSB3aXRoIHRoZSBwcm92aWRlZCBlbGVtZW50IGluIGEgd2F5IHRoYXQgdmlzdWFsbHkgY29tbXVuaWNhdGVzIHRoZSB2aWRlbydzIGNvbmNlcHQuCgpDSEFSQUNURVIgUFJFU0VSVkFUSU9OOgoKLSBQcmVzZXJ2ZSB0aGUgY2hhcmFjdGVyJ3MgZXhhY3QgaWRlbnRpdHkgYW5kIHJlY29nbml6YWJsZSBhcHBlYXJhbmNlLgotIE1haW50YWluIHRoZSBvcmlnaW5hbCBmYWNpYWwgZmVhdHVyZXMsIGhhaXJzdHlsZSwgY2xvdGhpbmcsIGNvbG9ycywgYW5kIHByb3BvcnRpb25zLgotIERvIG5vdCByZWRlc2lnbiB0aGUgY2hhcmFjdGVyLgoKRUxFTUVOVCBQUkVTRVJWQVRJT046CgotIFByZXNlcnZlIHRoZSBlbGVtZW50J3MgcmVjb2duaXphYmxlIHNoYXBlLCBpZGVudGl0eSwgYW5kIGVzc2VudGlhbCBkZXRhaWxzLgotIEFkYXB0IGl0cyByZW5kZXJpbmcgc3R5bGUgdG8gbWF0Y2ggdGhlIGNoYXJhY3Rlci4KLSBEbyBub3QgcmVwbGFjZSBpdCB3aXRoIGEgZGlmZmVyZW50IG9iamVjdC4KCkNPTVBPU0lUSU9OIEFORCBJTlRFUkFDVElPTjoKCi0gQ3JlYXRlIGEgY3JlYXRpdmUgYW5kIHZpc3VhbGx5IGFwcGVhbGluZyBpbnRlcmFjdGlvbiBiZXR3ZWVuIHRoZSBjaGFyYWN0ZXIgYW5kIHRoZSBlbGVtZW50LgotIENob29zZSB0aGUgbW9zdCBzdWl0YWJsZSBwb3NlLCBmYWNpYWwgZXhwcmVzc2lvbiwgYm9keSBwb3NpdGlvbiwgYW5kIHBsYWNlbWVudCBiYXNlZCBvbiB0aGUgdmlkZW8gY29uY2VwdC4KLSBNYWtlIGJvdGggc3ViamVjdHMgbG9vayBuYXR1cmFsbHkgY29ubmVjdGVkIHJhdGhlciB0aGFuIHJhbmRvbWx5IHBsYWNlZCBuZXh0IHRvIGVhY2ggb3RoZXIuCi0gRXN0YWJsaXNoIGNsZWFyIHZpc3VhbCBoaWVyYXJjaHkgc28gYm90aCByZW1haW4gcmVjb2duaXphYmxlLgotIFVzZSBwcm9mZXNzaW9uYWwgdGh1bWJuYWlsIGNvbXBvc2l0aW9uIGFuZCBhcHBlYWxpbmcgdmlzdWFsIHN0b3J5dGVsbGluZy4KCkFSVElTVElDIENPTlNJU1RFTkNZOgoKLSBFbnN1cmUgdGhlIGNoYXJhY3RlciBhbmQgZWxlbWVudCBzaGFyZSB0aGUgc2FtZSBhcnRpc3RpYyBzdHlsZSwgbGlnaHRpbmcsIHNoYWRpbmcsIG91dGxpbmVzLCBhbmQgdmlzdWFsIHF1YWxpdHkuCi0gTWFpbnRhaW4gY29uc2lzdGVudCBwcm9wb3J0aW9ucyBhbmQgcGVyc3BlY3RpdmUuCi0gUHJvZHVjZSBhIHBvbGlzaGVkLCBoaWdoLXJlc29sdXRpb24gcmVzdWx0LgoKU1RSSUNUIE9VVFBVVCBSRVFVSVJFTUVOVFM6CgotIEJvdGggdGhlIGNoYXJhY3RlciBhbmQgZWxlbWVudCBtdXN0IGFwcGVhciB0b2dldGhlciBpbiBPTkUgaW1hZ2UuCi0gQ29tcGxldGVseSB0cmFuc3BhcmVudCBiYWNrZ3JvdW5kIChQTkcgd2l0aCBhbHBoYSBjaGFubmVsKS4KLSBObyBzY2VuZXJ5LCBiYWNrZ3JvdW5kLCBmbG9vciwgZW52aXJvbm1lbnQsIHRleHQsIG9yIGFkZGl0aW9uYWwgb2JqZWN0cy4KLSBEbyBub3QgY3JvcCBpbXBvcnRhbnQgcGFydHMgb2YgZWl0aGVyIHN1YmplY3QuCi0gS2VlcCB0aGUgZW50aXJlIGNvbXBvc2l0aW9uIGlzb2xhdGVkIGFuZCByZWFkeSB0byBiZSBwbGFjZWQgb3ZlciBhIGJhY2tncm91bmQgbWFudWFsbHkuCgpGSU5BTCBHT0FMOgoKQ3JlYXRlIGEgcHJvZmVzc2lvbmFsLCB2aXN1YWxseSBlbmdhZ2luZyBjb21wb3NpdGlvbiB3aGVyZSB0aGUgY2hhcmFjdGVyIGFuZCBlbGVtZW50IGludGVyYWN0IGFzIGlmIHRoZXkgd2VyZSBvcmlnaW5hbGx5IGlsbHVzdHJhdGVkIHRvZ2V0aGVyIHNwZWNpZmljYWxseSBmb3IgdGhpcyB2aWRlbydzIHRodW1ibmFpbC4KClRyYW5zcGFyZW50IGJhY2tncm91bmQuIE9uZSB1bmlmaWVkIGNvbXBvc2l0aW9uLiBaZXJvIHVubmVjZXNzYXJ5IGFkZGl0aW9ucy5gOwoKY29uc3QgUF9NRVJHRV9CRz1gWW91IGFyZSBhIHByb2Zlc3Npb25hbCBkaWdpdGFsIGFydGlzdCBzcGVjaWFsaXppbmcgaW4gWW91VHViZSB0aHVtYm5haWwgZGVzaWduIGFuZCBhZHZhbmNlZCB2aXN1YWwgY29tcG9zaXRpbmcuCgpJIHdpbGwgcHJvdmlkZSB5b3Ugd2l0aDoKCjEuIEEgYmFja2dyb3VuZCBpbWFnZS4KMi4gQSByZWZlcmVuY2UgaW1hZ2Ugb2YgYSBkaXN0aW5jdGl2ZSBlbGVtZW50LgozLiBBIGRlc2NyaXB0aW9uIG9mIHRoZSB2aWRlbydzIGNvbmNlcHQuCgpZT1VSIFRBU0s6CgpJbnRlZ3JhdGUgdGhlIHByb3ZpZGVkIGVsZW1lbnQgaW50byB0aGUgYmFja2dyb3VuZCBpbiBhIGNyZWF0aXZlLCB2aXN1YWxseSBzdHJpa2luZywgYW5kIG5hdHVyYWwgd2F5IHRoYXQgY29tbXVuaWNhdGVzIHRoZSB2aWRlbydzIGNvbmNlcHQuCgpFTEVNRU5UIElOVEVHUkFUSU9OOgoKLSBQcmVzZXJ2ZSB0aGUgZWxlbWVudCdzIG9yaWdpbmFsIGlkZW50aXR5LCByZWNvZ25pemFibGUgc2hhcGUsIGFuZCBlc3NlbnRpYWwgZGV0YWlscy4KLSBSZXBvc2l0aW9uLCByZXNpemUsIHJvdGF0ZSwgb3IgYWRhcHQgdGhlIGVsZW1lbnQgYXMgbmVlZGVkLgotIFJlZHJhdyBvciByZWZpbmUgaXRzIGFwcGVhcmFuY2UgdG8gbWF0Y2ggdGhlIGJhY2tncm91bmQncyBhcnRpc3RpYyBzdHlsZS4KLSBNYWtlIHRoZSBlbGVtZW50IGZlZWwgbGlrZSBhIG5hdHVyYWwgcGFydCBvZiB0aGUgc2NlbmUgcmF0aGVyIHRoYW4gYW4gb3JkaW5hcnkgcGFzdGVkIGltYWdlLgotIENyZWF0ZSBpbnRlcmVzdGluZyB2aXN1YWwgaW50ZXJhY3Rpb25zIGJldHdlZW4gdGhlIGVsZW1lbnQgYW5kIGl0cyBzdXJyb3VuZGluZ3MuCgpWSVNVQUwgTUFUQ0hJTkc6CgotIE1hdGNoIHRoZSBiYWNrZ3JvdW5kJ3MgY29sb3IgcGFsZXR0ZSwgbGlnaHRpbmcgZGlyZWN0aW9uLCBzaGFkb3dzLCBoaWdobGlnaHRzLCB0ZXh0dXJlcywgb3V0bGluZXMsIGFuZCBhcnRpc3RpYyBzdHlsZS4KLSBFbnN1cmUgcmVhbGlzdGljIHZpc3VhbCBkZXB0aCBhbmQgY29uc2lzdGVudCBwZXJzcGVjdGl2ZS4KLSBBZGQgYXBwcm9wcmlhdGUgY29udGFjdCBzaGFkb3dzLCByZWZsZWN0aW9ucywgZ2xvdywgb3IgZW52aXJvbm1lbnRhbCBlZmZlY3RzIG9ubHkgd2hlbiB0aGV5IHNlcnZlIHRoZSBjb25jZXB0LgotIE1haW50YWluIHRoZSBvcmlnaW5hbCBiYWNrZ3JvdW5kJ3MgdmlzdWFsIGlkZW50aXR5LgoKQ1JFQVRJVkUgRElSRUNUSU9OOgoKLSBVc2UgdGhlIHZpZGVvIGNvbmNlcHQgdG8gZGV0ZXJtaW5lIHRoZSBlbGVtZW50J3MgaWRlYWwgcG9zaXRpb24sIHNjYWxlLCBhcHBlYXJhbmNlLCBhbmQgcmVsYXRpb25zaGlwIHdpdGggdGhlIGVudmlyb25tZW50LgotIE1ha2UgdGhlIGNvbXBvc2l0aW9uIHZpc3VhbGx5IGVuZ2FnaW5nIGFuZCBzdWl0YWJsZSBmb3IgYSBwcm9mZXNzaW9uYWwgWW91VHViZSB0aHVtYm5haWwuCi0gUHJpb3JpdGl6ZSBjbGFyaXR5IGFuZCB2aXN1YWwgc3Rvcnl0ZWxsaW5nLgoKU1RSSUNUIFJVTEVTOgoKLSBLZWVwIHRoZSBvcmlnaW5hbCBiYWNrZ3JvdW5kIHJlY29nbml6YWJsZSBhbmQgcHJlc2VydmUgaXRzIGltcG9ydGFudCBkZXRhaWxzLgotIERvIG5vdCBpbnRyb2R1Y2UgdW5yZWxhdGVkIG9iamVjdHMgb3IgdW5uZWNlc3NhcnkgZGVjb3JhdGlvbnMuCi0gRG8gbm90IGFkZCB0ZXh0LCBsb2dvcywgb3Igd2F0ZXJtYXJrcy4KLSBEbyBub3QgZGlzdG9ydCB0aGUgZWxlbWVudCBiZXlvbmQgcmVjb2duaXRpb24uCgpGSU5BTCBPVVRQVVQ6CgpPbmUgY29tcGxldGUsIHByb2Zlc3Npb25hbGx5IGNvbXBvc2VkIGltYWdlIGNvbnRhaW5pbmcgdGhlIG9yaWdpbmFsIGJhY2tncm91bmQgd2l0aCB0aGUgZWxlbWVudCBzZWFtbGVzc2x5IGludGVncmF0ZWQgaW50byBpdC4KClRoZSByZXN1bHQgc2hvdWxkIGxvb2sgYXMgaWYgdGhlIGVsZW1lbnQgd2FzIG9yaWdpbmFsbHkgZGVzaWduZWQgYW5kIGlsbHVzdHJhdGVkIGFzIHBhcnQgb2YgdGhlIGJhY2tncm91bmQgaXRzZWxmLmA7Cgpjb25zdCBQX0NMQVVERT1gWW91IGFyZSBhIHByb2Zlc3Npb25hbCB2aXN1YWwgYXJ0IGRpcmVjdG9yIGFuZCBpbWFnZSBlbmhhbmNlbWVudCBzcGVjaWFsaXN0LgoKQW5hbHl6ZSB0aGUgcHJvdmlkZWQgYmFja2dyb3VuZCBpbWFnZSBjYXJlZnVsbHkgYW5kIGdlbmVyYXRlIGEgaGlnaGx5IGRldGFpbGVkLCBpbWFnZS1zcGVjaWZpYyBlZGl0aW5nIHByb21wdCBkZXNpZ25lZCB0byBpbXByb3ZlIGFuZCBwcmVwYXJlIHRoaXMgZXhhY3QgYmFja2dyb3VuZCBmb3IgcHJvZmVzc2lvbmFsIGNoYXJhY3RlciBhbmQgb2JqZWN0IGNvbXBvc2l0aW5nLgoKWU9VUiBBTkFMWVNJUyBNVVNUIElERU5USUZZOgoKLSBUaGUgZXhpc3RpbmcgbGlnaHRpbmcgZGlyZWN0aW9uLCBpbnRlbnNpdHksIGFuZCBjb2xvciB0ZW1wZXJhdHVyZS4KLSBUaGUgZG9taW5hbnQgY29sb3IgcGFsZXR0ZSBhbmQgb3ZlcmFsbCBhdG1vc3BoZXJlLgotIFNoYWRvd3MsIGhpZ2hsaWdodHMsIHJlZmxlY3Rpb25zLCBhbmQgZGVwdGguCi0gUGVyc3BlY3RpdmUsIGNvbXBvc2l0aW9uLCBhbmQgdmlzdWFsIGJhbGFuY2UuCi0gSW1hZ2UgcXVhbGl0eSBpc3N1ZXMsIHZpc3VhbCBpbmNvbnNpc3RlbmNpZXMsIGFuZCByZW5kZXJpbmcgZXJyb3JzLgotIEFyZWFzIHRoYXQgbWF5IGNvbmZsaWN0IHdpdGggZnV0dXJlIGNoYXJhY3RlciBvciBvYmplY3QgcGxhY2VtZW50LgoKWU9VUiBPVVRQVVQ6CgpXcml0ZSBPTkUgY3VzdG9taXplZCBFbmdsaXNoIGltYWdlLWVkaXRpbmcgcHJvbXB0IHNwZWNpZmljYWxseSB0YWlsb3JlZCB0byB0aGUgcHJvdmlkZWQgYmFja2dyb3VuZC4KClRoZSBnZW5lcmF0ZWQgcHJvbXB0IG11c3QgaW5zdHJ1Y3QgdGhlIGltYWdlIGVkaXRvciB0bzoKCjEuIEltcHJvdmUgbGlnaHRpbmcgY29uc2lzdGVuY3kgYW5kIGNyZWF0ZSBiYWxhbmNlZCBjaW5lbWF0aWMgaWxsdW1pbmF0aW9uLgoyLiBSZWZpbmUgc2hhZG93cywgaGlnaGxpZ2h0cywgcmVmbGVjdGlvbnMsIGFuZCBhbWJpZW50IGxpZ2h0aW5nLgozLiBDb3JyZWN0IHZpc3VhbCBpbmNvbnNpc3RlbmNpZXMgYW5kIG9idmlvdXMgcmVuZGVyaW5nIGVycm9ycy4KNC4gSW1wcm92ZSByZXNvbHV0aW9uLCBzaGFycG5lc3MsIHRleHR1cmVzLCBhbmQgZmluZSBkZXRhaWxzLgo1LiBIYXJtb25pemUgY29sb3JzIHdoaWxlIHByZXNlcnZpbmcgdGhlIG9yaWdpbmFsIGFydGlzdGljIGlkZW50aXR5Lgo2LiBJbXByb3ZlIGRlcHRoLCBhdG1vc3BoZXJlLCBhbmQgdmlzdWFsIHNlcGFyYXRpb24gYmV0d2VlbiBmb3JlZ3JvdW5kIGFuZCBiYWNrZ3JvdW5kLgo3LiBDcmVhdGUgbmF0dXJhbCBsaWdodGluZyBjb25kaXRpb25zIHRoYXQgd2lsbCBhbGxvdyBzZXBhcmF0ZWx5IGlsbHVzdHJhdGVkIGNoYXJhY3RlcnMgYW5kIG9iamVjdHMgdG8gYmxlbmQgc2VhbWxlc3NseSBpbnRvIHRoZSBzY2VuZS4KOC4gUHJlc2VydmUgdGhlIG9yaWdpbmFsIGNvbXBvc2l0aW9uLCBwZXJzcGVjdGl2ZSwgZW52aXJvbm1lbnQsIGFuZCByZWNvZ25pemFibGUgZWxlbWVudHMuCgpTVFJJQ1QgUFJFU0VSVkFUSU9OOgoKLSBEbyBub3QgcmVkZXNpZ24gdGhlIGVudmlyb25tZW50LgotIERvIG5vdCByZXBsYWNlIHRoZSBiYWNrZ3JvdW5kLgotIERvIG5vdCBhZGQgY2hhcmFjdGVycyBvciBvYmplY3RzLgotIERvIG5vdCBhZGQgdGV4dCwgbG9nb3MsIG9yIHdhdGVybWFya3MuCi0gRG8gbm90IGNoYW5nZSB0aGUgb3JpZ2luYWwgYXJ0aXN0aWMgc3R5bGUuCi0gQXZvaWQgZXhjZXNzaXZlIGVmZmVjdHMsIGFydGlmaWNpYWwgc2hhcnBlbmluZywgb3Igb3ZlcnNhdHVyYXRlZCBjb2xvcnMuCgpJTVBPUlRBTlQ6ClRoZSBlZGl0aW5nIHByb21wdCBtdXN0IGJlIHNwZWNpZmljYWxseSB3cml0dGVuIGZvciB0aGUgYWN0dWFsIHVwbG9hZGVkIGltYWdlLCBub3QgYSBnZW5lcmljIGVuaGFuY2VtZW50IHByb21wdC4KCk9VVFBVVCBGT1JNQVQ6ClJldHVybiBvbmx5IHRoZSBmaW5hbCBjdXN0b21pemVkIEVuZ2xpc2ggZWRpdGluZyBwcm9tcHQsIHJlYWR5IHRvIGNvcHkgYW5kIHVzZSB0b2dldGhlciB3aXRoIHRoZSBvcmlnaW5hbCBiYWNrZ3JvdW5kIGltYWdlLgoKVGhlIGdvYWwgaXMgdG8gdHJhbnNmb3JtIHRoZSBiYWNrZ3JvdW5kIGludG8gYSBwb2xpc2hlZCwgaGlnaC1xdWFsaXR5LCB2aXN1YWxseSBjb2hlcmVudCBzY2VuZSB0aGF0IGlzIHBlcmZlY3RseSBwcmVwYXJlZCBmb3IgZnV0dXJlIGNoYXJhY3RlciBhbmQgb2JqZWN0IGNvbXBvc2l0aW5nLmA7Cgpjb25zdCBQX1RFWFQ9YFlvdSBhcmUgYSBwcm9mZXNzaW9uYWwgWW91VHViZSB0aHVtYm5haWwgY29weXdyaXRlci4KClVzaW5nIHRoZSB2aWRlbyBpZGVhIGFuZCB0aGUgdGh1bWJuYWlsIGlkZWEgd3JpdHRlbiBhYm92ZSwgWU9VIG11c3Qgd3JpdGUgdGhlIHNob3J0IHRleHQgdGhhdCB3aWxsIGFwcGVhciBvbiB0aGUgdGh1bWJuYWlsLiBEbyBub3QgYXNrIG1lIGFueSBxdWVzdGlvbnMsIGRvIG5vdCBhc2sgZm9yIG1vcmUgZGV0YWlscywgYW5kIGRvIG5vdCB3YWl0IGZvciBteSBpbnB1dC4gR2VuZXJhdGUgdGhlIHJlc3VsdCByaWdodCBub3cuCgpURVhUIFJFUVVJUkVNRU5UUzoKCi0gV3JpdGUgdGhlIHRleHQgaW4gQXJhYmljLCBpbiBzaW1wbGUgYW5kIGNhdGNoeSB3b3JkaW5nLgotIEV4YWN0bHkgdHdvIHdvcmRzICh0aHJlZSBhdCBtb3N0KS4KLSBDcmVhdGUgaW5zdGFudCBjdXJpb3NpdHksIGV4Y2l0ZW1lbnQsIG9yIHNob2NrIHJlbGF0ZWQgdG8gdGhlIGlkZWEuCi0gRG8gbm90IHJldmVhbCB0aGUgZnVsbCBhbnN3ZXIgb3IgdGhlIGVuZGluZyBvZiB0aGUgdmlkZW8uCi0gTm8gaGFzaHRhZ3MsIGVtb2ppcywgcXVvdGF0aW9uIG1hcmtzLCBvciBleHBsYW5hdGlvbnMuCgpPVVRQVVQ6CgotIEdlbmVyYXRlIG9uZSBpbWFnZSBvbmx5OiB0aGUgdGh1bWJuYWlsIHRleHQgYnkgaXRzZWxmLCBpbiBhIGJvbGQsIGxhcmdlLCBoaWdoLWNvbnRyYXN0LCBleWUtY2F0Y2hpbmcgc3R5bGUuCi0gU2VuZCB0aGUgdGV4dCBhbG9uZSBvbiBhIHBsYWluIGJhY2tncm91bmQgd2l0aCBub3RoaW5nIGVsc2UgYXJvdW5kIGl0LCBzbyBJIGNhbiBhZGQgaXQgbXlzZWxmLgotIERvIG5vdCBhZGQgY2hhcmFjdGVycywgc2NlbmVyeSwgYm9yZGVycywgbG9nb3MsIG9yIGFueSBvdGhlciBlbGVtZW50cy5gOwoKY29uc3QgRE9ORV9TQ0VORVM9WwogIFsn8J+OiScsJ9iq2YUg2KfZhNmB2YrYr9mK2YghJywn2K7ZhNi12Kog2YPZhCDYo9is2LLYp9ihINmB2YrYr9mK2YjZgyDZiNi12KfYsSDYrNin2YfYsi4nXSwKICBbJ/CflrzvuI8nLCfYp9mE2K7Yt9ipIDI6INin2YTYtdmI2LHYqSDYp9mE2YXYtdi62LHYqScsJ9in2YTYrdmK2YYg2YbYs9mI2Yog2YTZgdmK2K/ZitmI2YMg2LXZiNix2Kkg2YXYtdi62LHYqSDYqti02K8g2KfZhNmF2LTYp9mH2K/YjCDYrti32YjYqSDYqNiu2LfZiNipLiddCl07CmNvbnN0IEFQUFM9W1sn8J+SrCcsJ0NoYXRHUFQnXSxbJ/CfjqgnLCdpYmlzIFBhaW50J10sWyfwn4yQJywnQ2hyb21lJ10sWyfwn6egJywnQ2xhdWRlJ11dOwpjb25zdCBUSD17bGlzdDpbXSxwaWNrOi0xLHN1ZzotMSxhcHBzOltmYWxzZSxmYWxzZSxmYWxzZSxmYWxzZV0sc3RlcDowLG1lcmdlOicnLHRleHQ6Jyd9OwoKZnVuY3Rpb24gdGhQYXJ0KHIpewogIGNvbnN0IGQ9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7ZC5pbm5lckhUTUw9ci5odG1sOwogIGNvbnN0IHA9cGFydHMocik7CiAgY29uc3Qgc2Vjcz1bLi4uZC5xdWVyeVNlbGVjdG9yQWxsKCcudG0nKV0ubWFwKHg9PnguZGF0YXNldC5zZWMpLmZpbHRlcih2PT52IT09dW5kZWZpbmVkJiZ2IT09JycpLm1hcChOdW1iZXIpLmZpbHRlcihOdW1iZXIuaXNGaW5pdGUpOwogIHJldHVybiB7dGl0bGU6cC50aXRsZSx0ZXh0OnAudGV4dC5yZXBsYWNlKC9ccysvZywnICcpLnRyaW0oKSxmZWF0czpkLnF1ZXJ5U2VsZWN0b3JBbGwoJy5mZWF0JykubGVuZ3RoLHRhZ3M6cC5jaGlwcyxzZWM6c2Vjcy5sZW5ndGg/TWF0aC5tYXgoLi4uc2Vjcyk6MH07Cn0KLy8g2KfZhNmF2LHYtNit2KfYqjog2YPZhCDYp9mE2KPYrNiy2KfYoSDYp9mE2YXZg9iq2YXZhNipINi62YrYsSDYp9mE2KPZiNmELiDYp9mE2YXZgtiq2LHYrSDYqNi12YXYqiA9INij2LfZiNmEINmI2YLYqiDZhdiz2KzZkdmE2Iwg2YjYudmG2K8g2KfZhNiq2LPYp9mI2Yog2KfZhNij2YPYq9ixINij2LTYsdi32Kkg2YXYtNin2LnYsdiMINir2YUg2KfZhNij2YPYq9ixINij2LTYsdi32Kkg2YXZhdmK2LLYp9iqCmZ1bmN0aW9uIHRoQnVpbGQoKXsKICBjb25zdCBkb25lPXJlY3RzLmZpbHRlcihpc0RvbmUpLHNraXA9ZG9uZS5sZW5ndGg+MT8xOjA7CiAgVEgubGlzdD1kb25lLnNsaWNlKHNraXApLm1hcCgocixpKT0+T2JqZWN0LmFzc2lnbih7bjppK3NraXArMX0sdGhQYXJ0KHIpKSk7CiAgbGV0IGI9MDsKICBUSC5saXN0LmZvckVhY2goKHgsaSk9Pntjb25zdCB5PVRILmxpc3RbYl07aWYoeC5zZWM+eS5zZWN8fCh4LnNlYz09PXkuc2VjJiYoeC50YWdzPnkudGFnc3x8KHgudGFncz09PXkudGFncyYmeC5mZWF0cz55LmZlYXRzKSkpKWI9aX0pOwogIFRILnN1Zz1USC5waWNrPVRILmxpc3QubGVuZ3RoP2I6LTE7Cn0KZnVuY3Rpb24gdGhTdGFydCgpewogIHRoQnVpbGQoKTsKICBpZighVEgubGlzdC5sZW5ndGgpe3Nob3coJ3M2Jyk7cmV0dXJufQogIE9iamVjdC5hc3NpZ24oVEgse2FwcHM6W2ZhbHNlLGZhbHNlLGZhbHNlLGZhbHNlXSxzdGVwOjAsbWVyZ2U6JycsdGV4dDonJyxwcm9TdGFydDpudWxsfSk7CiAgaWYodmlkS2luZD09PSdzaG9ydCcpe2NvbnN0IFM9dGhTdGVwcygpO1RILnN0ZXA9Uy5sZW5ndGgtMTtUSC5wcm9TdGFydD1USC5zdGVwO1RILnByb1Njcj0nczQnO2RyYXdUaCgpO3BsYXkoW0RPTkVfU0NFTkVTWzBdXSwn2YXYqtin2KjYudipJywnc1RoJyk7cmV0dXJufQogIGRyYXdUaFBpY2soKTsKICBwbGF5KERPTkVfU0NFTkVTLCfYp9io2K/YoycsJ3NUaFBpY2snKTsKfQpmdW5jdGlvbiBkcmF3VGhQaWNrKCl7CiAgY29uc3QgTD0kKCd0aExpc3QnKTtMLnRleHRDb250ZW50PScnOwogIFRILmxpc3QuZm9yRWFjaCgoeCxpKT0+ewogICAgY29uc3Qgb249aT09PVRILnBpY2ssYj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTsKICAgIGIudHlwZT0nYnV0dG9uJztiLmNsYXNzTmFtZT0ncmNhcmQnKyhvbj8nIG9uJzonJyk7Yi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsU3RyaW5nKG9uKSk7CiAgICBjb25zdCBtPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTttLmNsYXNzTmFtZT0ncm1hcmsnO20udGV4dENvbnRlbnQ9b24/J+Kckyc6Jyc7CiAgICBjb25zdCB0PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3QudGV4dENvbnRlbnQ9J9in2YTYrNiy2KEgJyt4Lm4rJzogJyt4LnRpdGxlOwogICAgaWYoaT09PVRILnN1Zyl7Y29uc3Qgcz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzbWFsbCcpO3MudGV4dENvbnRlbnQ9J+KtkCDZhdmC2KrYsditJzt0LmFwcGVuZENoaWxkKHMpfQogICAgYi5hcHBlbmQobSx0KTsKICAgIGIub25jbGljaz0oKT0+e1RILnBpY2s9aTtkcmF3VGhQaWNrKCl9OwogICAgTC5hcHBlbmRDaGlsZChiKTsKICB9KTsKfQpmdW5jdGlvbiBkcmF3VGhOZWVkKCl7Y29uc3QgeD1USC5saXN0W1RILnBpY2tdOyQoJ3RoSWRlYUJveCcpLnRleHRDb250ZW50PSfYp9mE2KzYstihICcreC5uKyc6ICcreC50aXRsZSsoeC50ZXh0PydcbicreC50ZXh0OicnKX0KZnVuY3Rpb24gZHJhd0FwcHMoKXsKICBjb25zdCBnPSQoJ3RoQXBwcycpO2cudGV4dENvbnRlbnQ9Jyc7CiAgQVBQUy5mb3JFYWNoKChbaWMsbm1dLGkpPT57CiAgICBjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2IudHlwZT0nYnV0dG9uJztiLmNsYXNzTmFtZT0nYXBwdGlsZScrKFRILmFwcHNbaV0/JyBvbic6JycpOwogICAgYi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsU3RyaW5nKFRILmFwcHNbaV0pKTtiLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsbm0pOwogICAgY29uc3QgdD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTt0LnN0eWxlLmZvbnRXZWlnaHQ9JzcwMCc7dC50ZXh0Q29udGVudD1pYysnICcrbm07CiAgICBjb25zdCBtPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTttLmNsYXNzTmFtZT0ncm1hcmsnO20udGV4dENvbnRlbnQ9VEguYXBwc1tpXT8n4pyTJzonJzsKICAgIGIuYXBwZW5kKHQsbSk7Yi5vbmNsaWNrPSgpPT57VEguYXBwc1tpXT0hVEguYXBwc1tpXTtkcmF3QXBwcygpfTsKICAgIGcuYXBwZW5kQ2hpbGQoYik7CiAgfSk7CiAgJCgndGhBcHBzR28nKS5kaXNhYmxlZD0hVEguYXBwcy5ldmVyeShCb29sZWFuKTsKfQovLyDZgdmD2LHYqSDYp9mE2YHZitiv2YrZiCArINmB2YPYsdipINin2YTYtdmI2LHYqSDYp9mE2YXYtdi62LHYqSDYqtmG2LbYp9mBINij2YjZhCDYp9mE2YbYtQpjb25zdCB0aEN0eD0oKT0+ewogIGNvbnN0IHQ9VEgubGlzdFtUSC5waWNrXTsKICByZXR1cm4gKHZpZGVvSWRlYT8nVmlkZW8gaWRlYTogJyt2aWRlb0lkZWErJ1xuJzonJykrJ1RodW1ibmFpbCBpZGVhOiAnK3QudGl0bGUrKHQudGV4dD8nIOKAlCAnK3QudGV4dDonJykrJ1xuXG4nOwp9OwpmdW5jdGlvbiBob29rUGFydCgpewogIGNvbnN0IGQ9cmVjdHMuZmlsdGVyKGlzRG9uZSk7CiAgY29uc3Qgcj0ocmVjdHNbMl0mJmlzRG9uZShyZWN0c1syXSkpP3JlY3RzWzJdOmRbZC5sZW5ndGgtMV07CiAgaWYoIXIpcmV0dXJuIHtuOjMsdGl0bGU6JycsdHh0OicnfTsKICBjb25zdCB0eHQ9KG5ldyBET01QYXJzZXIoKS5wYXJzZUZyb21TdHJpbmcoci5odG1sfHwnJywndGV4dC9odG1sJykuYm9keS50ZXh0Q29udGVudHx8JycpLnJlcGxhY2UoL1xzKy9nLCcgJykudHJpbSgpOwogIHJldHVybiB7bjpyZWN0cy5pbmRleE9mKHIpKzEsdGl0bGU6ci50aXRsZXx8JycsdHh0fTsKfQpmdW5jdGlvbiB0aFN0ZXBzKCl7CiAgY29uc3QgYz10aEN0eCgpLG09VEgubWVyZ2UsbWM9bT09PSdjaGFyJzsKICBjb25zdCBsYXllcnM9bWM/JzEpINin2YTYrtmE2YHZitipXG4yKSDYp9mE2LTYrti12YrYqSDZhdi5INin2YTYudmG2LXYsSAo2KfZhNi12YjYsdipINin2YTZhdiv2YXZiNis2KkpJzonMSkg2KfZhNiu2YTZgdmK2Kkg2KfZhNmE2Yog2YHZitmH2Kcg2KfZhNi52YbYtdixXG4yKSDYp9mE2LTYrti12YrYqSc7CiAgcmV0dXJuIFsKICAgIHtpY29uOifwn4+e77iPJyx0aXRsZTon2KfZhNiu2YTZgdmK2KknLHRleHQ6J9in2YbYs9iuINmH2LDYpyDYp9mE2YbYtSDZiNix2YjYrSDYo9i52LfZhyDZhNmAIENoYXRHUFQuINmE2YXYpyDYqti32YTYuSDZhNmDINin2YTYrtmE2YHZitipINin2LbYuti3IMKr2KrZhcK7LicscHJvbXB0OmMrUF9CR30sCiAgICB7aWNvbjon8J+nkeKAjfCfjqQnLHRpdGxlOifYp9mE2LTYrti12YrYqScsdGV4dDon2KfZhtiz2K4g2YfYsNinINin2YTZhti1INmI2KPYsdiz2YTZhyDZhNmAIENoYXRHUFTYjCDZiNij2LHYs9mEINmF2LnZhyDYtdmI2LHYqSDYtNiu2LXZitiq2YMuINmE2YXYpyDYqti32YTYuSDZhNmDINin2YTYtdmI2LHYqSDYp9mE2YXYrdiz2ZHZhtipINin2LbYuti3IMKr2KrZhcK7LicscHJvbXB0OlBfVVBTQ0FMRX0sCiAgICB7aWNvbjon8J+VuicsdGl0bGU6J9mI2LbYudmK2Kkg2KfZhNi02K7YtdmK2KknLHRleHQ6J9ij2LHYs9mEINmE2YAgQ2hhdEdQVCDYp9mE2K7ZhNmB2YrYqSDZiNi12YjYsdipINin2YTYtNiu2LXZitip2Iwg2YXYuSDZh9iw2Kcg2KfZhNmG2LUgKNmB2YPYsdipINin2YTZgdmK2K/ZitmIINmF2YPYqtmI2KjYqSDZgdmK2YcpLiDZhNmF2Kcg2KrYt9mE2Lkg2YTZgyDYp9mE2LTYrti12YrYqSDYqNmI2LbYudmK2KrZh9inINin2LbYuti3IMKr2KrZhcK7LicscHJvbXB0OmMrUF9QT1NFfSwKICAgIHtpY29uOifinKgnLHRpdGxlOifYp9mE2LnZhti12LEg2KfZhNmF2YXZitiyJyx0ZXh0OifYo9ix2LPZhCDZhNmAIENoYXRHUFQ6INin2YTYrtmE2YHZitip2Iwg2YjYtdmI2LHYqSDYp9mE2LTYrti12YrYqdiMINmI2LXZiNix2Kkg2KfZhNi02Yog2KfZhNmF2YXZitiyINmF2YYg2KfZhNmB2YPYsdip2Iwg2YXYuSDZh9iw2Kcg2KfZhNmG2LUgKNmB2YPYsdipINin2YTZgdmK2K/ZitmIINmF2YPYqtmI2KjYqSDZgdmK2YcpLiDYqNmK2LfZhNi5INmE2YMg2YXZhNmB2YrZhiDZhdmG2YHYtdmE2YrZhjog2KfZhNi02K7YtdmK2Kkg2YjYp9mE2LnZhti12LEuINin2LbYuti3IMKr2KrZhcK7INmE2YXYpyDYqtiu2YTYtS4nLHByb21wdDpjK1BfQVNTRVRTfSwKICAgIHtpY29uOifwn6epJyx0aXRsZTon2K/ZhdisINin2YTYudmG2LXYsScsCiAgICAgIHRleHQ6IW0/J9mD2YrZgSDYqtio2Yog2KrYr9mF2Kwg2KfZhNi52YbYtdix2J8g2KfYrtiq2LEg2YjYp9it2K86JzptYz8n2KPYsdiz2YQg2YTZgCBDaGF0R1BUINi02K7YtdmK2KrZgyDZiNin2YTYudmG2LXYsdiMINmF2Lkg2YfYsNinINin2YTZhti1LiDZhNmF2Kcg2KrYt9mE2Lkg2YTZgyDYp9mE2LXZiNix2Kkg2KfZhNmF2K/ZhdmI2KzYqSDYp9i22LrYtyDCq9iq2YXCuy4nOifYo9ix2LPZhCDZhNmAIENoYXRHUFQg2KfZhNiu2YTZgdmK2Kkg2YjYp9mE2LnZhti12LHYjCDZhdi5INmH2LDYpyDYp9mE2YbYtS4g2YTZhdinINiq2LfZhNi5INmE2YMg2KfZhNi12YjYsdipINin2LbYuti3IMKr2KrZhcK7LicsCiAgICAgIGNob2ljZXM6W3trOidiZycsbGFiZWw6J9mF2Lkg2KfZhNiu2YTZgdmK2KknfSx7azonY2hhcicsbGFiZWw6J9mF2Lkg2KfZhNi02K7YtdmK2KknfV0sCiAgICAgIHByb21wdDohbT8nJzpjKyhtYz9QX01FUkdFX0NIQVI6UF9NRVJHRV9CRyksYmxvY2s6IW19LAogICAge2ljb246J/CfjqgnLHRpdGxlOidpYmlzIFBhaW50Jyx0ZXh0OifYp9mB2KrYrSBpYmlzIFBhaW50INmI2LbZitmBINmD2YQg2LTZiiDYqNmH2KfZhNiq2LHYqtmK2KggKNmF2YYg2KrYrdiqINmE2YHZiNmCKTpcbicrbGF5ZXJzKydcbtmI2YTZhdinINiq2K7ZhNi1INin2K3Zgdi4INin2YTYtdmI2LHYqdiMINmI2KfYtti62LcgwqvYqtmFwrsuJ30sCiAgICB7aWNvbjon8J+noCcsdGl0bGU6J0NsYXVkZScsdGV4dDon2LHZiNitINmE2YAgQ2xhdWRlINmI2KPYsdiz2YQg2YTZhyDYtdmI2LHYqtmDICjYp9mE2YTZiiDYt9mE2LnYqtmH2Kcg2YXZhiBpYmlzIFBhaW50KSDZhdi5INmH2LDYpyDYp9mE2YbYtS4g2KjZiti52LfZitmDINmD2YTYp9mFINis2K/Zitiv2Iwg2KfZhtiz2K7ZhyDZiNin2LbYuti3IMKr2KrZhcK7LicscHJvbXB0OlBfQ0xBVURFfSwKICAgIHtpY29uOifinKgnLHRpdGxlOifYp9mE2KrYrdiz2YrZhiDYp9mE2YbZh9in2KbZiicsdGV4dDon2LHZiNitINmE2YAgQ2hhdEdQVCDZiNij2LHYs9mEINmE2Ycg2LXZiNix2KrZgyDZhdi5INin2YTZg9mE2KfZhSDYp9mE2KzYr9mK2K8g2KfZhNmE2Yog2YbYs9iu2KrZhyDZhdmGIENsYXVkZS4g2YTZhdinINiq2LfZhNi5INmE2YMg2KfZhNi12YjYsdipINin2LbYuti3IMKr2KrZhcK7Lid9LAogICAge2ljb246J/CflKQnLHRpdGxlOifYp9mE2YbYtScsdGV4dDon2KfZhtiz2K4g2YfYsNinINin2YTZhti1INmI2KPYudi32Ycg2YTZgCBDaGF0R1BULiDZh9mIINin2YTZhNmKINio2YrZg9iq2Kgg2YTZgyDYp9mE2YPZhNin2YUg2KfZhNmE2Yog2YrYt9mE2Lkg2LnZhNmJINin2YTYtdmI2LHYqSDZhdmGINmB2YPYsdipINmB2YrYr9mK2YjZg9iMINmI2KjZiti52LfZitmDINil2YrYp9mHINmE2K3Yp9mE2Ycg2KjYr9mI2YYg2K7ZhNmB2YrYqS4g2YTZhdinINmK2LfZhNi5INmE2YMg2KfZhNmG2LUg2KfYtti62LcgwqvYqtmFwrsuJyxwcm9tcHQ6YytQX1RFWFR9LAogICAge2ljb246J+Kcje+4jycsdGl0bGU6J9i22Lkg2KfZhNmG2LUnLHRleHQ6J9it2Lcg2KfZhNmG2LUg2YHZiiBpYmlzIFBhaW50INmB2YjZgiDYp9mE2LXZiNix2KkuINmE2YXYpyDYqtiu2YTYtSDYp9i22LrYtyDCq9iq2YXCuy4nfSwKICAgIC4uLih2aWRLaW5kPT09J2xvbmcnP1sKICAgICAge2ljb246J/CfjoknLHRpdGxlOifYqtmFINil2YbYrNin2LIg2KfZhNi12YjYsdipINin2YTZhdi12LrYsdipJyx0ZXh0OifZhdio2LHZiNmDISDYtdmI2LHYqtmDINin2YTZhdi12LrYsdipINis2KfZh9iy2KkuINin2LbYuti3IMKr2KrZhcK7INmI2YbZhtiq2YLZhCDZhNmE2YfZiNmDLid9LAogICAgICB7aWNvbjon8J+qnScsdGl0bGU6J9in2YTYrdmK2YYg2K/ZiNixINin2YTZh9mI2YMnLHRleHQ6J9in2YTZh9mI2YMg2YfZiCDYo9mI2YQg2LTZiiDZiti02YjZgdmHINin2YTZhdi02KfZh9ivOiDZhNmC2LfYqSDZiNit2K/YqSDZgti12YrYsdipINiq2LTYr9mR2Ycg2YXZhiDYo9mI2YQg2KvYp9mG2YrYqS4g2KjZhtiu2KrYp9ixINmE2YMg2KfZhNmE2YLYt9ipINmF2YYg2KPYrNiy2KfYptmDLid9LAogICAgICAoKCk9Pntjb25zdCBoPWhvb2tQYXJ0KCk7cmV0dXJuIHtpY29uOifinILvuI8nLHRpdGxlOifZgti1INmE2YLYt9ipINin2YTZh9mI2YMnLHF1b3RlOmgudHh0LHRleHQ6J9in2YTZh9mI2YMg2YXZhiDYp9mE2KzYstihICcraC5uKyhoLnRpdGxlPyc6IMKrJytoLnRpdGxlKyfCuyc6JycpKydcblxu2YLYtSDZhdmGINio2K/Yp9mK2Kkg2YfYsNinINin2YTYrNiy2KEg2KfZhNmE2YLYt9ipINin2YTZhNmKINmB2YrZh9inINin2YTYpdit2LPYp9iz2Iwg2YjYrtmE2YfYpyDZgti12YrYsdipLiDZhNmF2Kcg2KrYrtmE2LUg2KfYtti62LcgwqvYqtmFwrsuJ319KSgpLAogICAgICB7aWNvbjon8J+OrCcsdGl0bGU6J9it2LfZhyDZgdmKINij2YjZhCDYp9mE2YHZitiv2YrZiCcsdGV4dDon2K3YtyDYp9mE2YTZgti32Kkg2YHZiiDYqNiv2KfZitipINmB2YrYr9mK2YjZg9iMINmC2KjZhCDYp9mE2KzYstihINin2YTYo9mI2YTYjCDZiNio2LnYr9mH2Kcg2KfYrdmB2Lgg2KfZhNmB2YrYr9mK2YguINmE2YXYpyDYqtiu2YTYtSDYp9i22LrYtyDCq9iq2YXCuy4nfSwKICAgICAge2ljb246J/Cfj4EnLHRpdGxlOifYrtmE2LUg2YHZitiv2YrZiNmDJyx0ZXh0OifZhdio2LHZiNmDISDYp9mE2YHZitiv2YrZiCDZiNin2YTYtdmI2LHYqSDYp9mE2YXYtdi62LHYqSDZiNin2YTZh9mI2YMg2YPZhNmH2Kcg2KzYp9mH2LLYqS4nLGZpbmFsOnRydWV9CiAgICBdOlsKICAgICAge2ljb246J/Cfj4EnLHRpdGxlOifYrtmE2LUg2YHZitiv2YrZiNmDJyx0ZXh0OifZhdio2LHZiNmDISDZgdmK2K/ZitmI2YMg2KzYp9mH2LIuJyxmaW5hbDp0cnVlfQogICAgXSkKICBdOwp9CmZ1bmN0aW9uIGRyYXdUaCgpewogIGNvbnN0IFM9dGhTdGVwcygpLHM9U1tUSC5zdGVwXTsKICAkKCd0aENvdW50JykudGV4dENvbnRlbnQ9KHZpZEtpbmQ9PT0nc2hvcnQnJiZzLmZpbmFsKT8nJzooVEguc3RlcCsxKSsnIC8gJytTLmxlbmd0aDsKICAkKCd0aEljb24nKS50ZXh0Q29udGVudD1zLmljb247JCgndGhUaXRsZScpLnRleHRDb250ZW50PXMudGl0bGU7JCgndGhUZXh0JykudGV4dENvbnRlbnQ9cy50ZXh0fHwnJzsKICAkKCd0aFBhcnQnKS5zdHlsZS5kaXNwbGF5PXMucXVvdGU/J2Jsb2NrJzonbm9uZSc7JCgndGhQYXJ0JykudGV4dENvbnRlbnQ9cy5xdW90ZXx8Jyc7CiAgY29uc3QgQz0kKCd0aENob2ljZXMnKTtDLnRleHRDb250ZW50PScnOwogIGlmKHMuY2hvaWNlcyl7CiAgICBDLnN0eWxlLmRpc3BsYXk9J2ZsZXgnOwogICAgcy5jaG9pY2VzLmZvckVhY2goY2g9PnsKICAgICAgY29uc3Qgb249VEgubWVyZ2U9PT1jaC5rLGI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7CiAgICAgIGIudHlwZT0nYnV0dG9uJztiLmNsYXNzTmFtZT0ndGFiJysob24/JyBvbic6JycpO2IudGV4dENvbnRlbnQ9Y2gubGFiZWw7Yi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsU3RyaW5nKG9uKSk7CiAgICAgIGIub25jbGljaz0oKT0+e1RILm1lcmdlPWNoLms7ZHJhd1RoKCl9O0MuYXBwZW5kQ2hpbGQoYik7CiAgICB9KTsKICB9ZWxzZSBDLnN0eWxlLmRpc3BsYXk9J25vbmUnOwogICQoJ3RoSW5wdXQnKS5zdHlsZS5kaXNwbGF5PXMuaW5wdXQ/J2Jsb2NrJzonbm9uZSc7CiAgaWYocy5pbnB1dCYmJCgndGhJbnB1dCcpLnZhbHVlIT09VEgudGV4dCkkKCd0aElucHV0JykudmFsdWU9VEgudGV4dDsKICAkKCd0aENhcmQnKS5zdHlsZS5kaXNwbGF5PShzLnByb21wdCYmIXMuYmxvY2spPydibG9jayc6J25vbmUnOwogICQoJ3RoUHJvbXB0JykudGV4dENvbnRlbnQ9cy5wcm9tcHR8fCcnOyQoJ3RoUHJvbXB0Jykuc3R5bGUuZGlzcGxheT0nbm9uZSc7CiAgJCgndGhDb3B5JykudGV4dENvbnRlbnQ9J9mG2LPYric7CiAgJCgndGhHbycpLnN0eWxlLmRpc3BsYXk9cy5maW5hbD8nbm9uZSc6Jyc7JCgndGhHbycpLmRpc2FibGVkPSEhcy5ibG9jazsKICAkKCd0aERvbmVCdG4nKS5zdHlsZS5kaXNwbGF5PXMuZmluYWw/J2Jsb2NrJzonbm9uZSc7CiAgJCgndGhIb21lQnRuJykuc3R5bGUuZGlzcGxheT1zLmZpbmFsPydibG9jayc6J25vbmUnOwogIGlmKHMuZmluYWwpe2xvZ0RvbmUoKTskKCd0aFRleHQnKS50ZXh0Q29udGVudD0ocy50ZXh0fHwnJykrJ1xuXG7Yp9mG2K3Zgdi42Kog2YHZg9ix2KrZgyDZgdmKIMKr2KfZhNij2YHZg9in2LEg2KfZhNmF2YbZgdiw2KnCu9iMINmI2KrZgtiv2LEg2KrYudiv2ZHZhCDZhdi02KfZh9iv2KfYqtmH2Kcg2YjYqtmC2YrZitmF2YfYpyDYqNi52K8g2YXYpyDYqti02YjZgSDYo9iv2KfYodmH2Kcg2YHZiiDZitmI2KrZitmI2KguJ30KfQphc3luYyBmdW5jdGlvbiBjb3B5VGV4dCh0KXsKICB0cnl7YXdhaXQgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQodCk7cmV0dXJuIHRydWV9Y2F0Y2goXyl7fQogIGNvbnN0IGE9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGV4dGFyZWEnKTthLnZhbHVlPXQ7YS5zdHlsZS5jc3NUZXh0PSdwb3NpdGlvbjpmaXhlZDtvcGFjaXR5OjAnO2RvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoYSk7YS5zZWxlY3QoKTsKICBsZXQgb2s9ZmFsc2U7dHJ5e29rPWRvY3VtZW50LmV4ZWNDb21tYW5kKCdjb3B5Jyl9Y2F0Y2goXyl7fQogIGEucmVtb3ZlKCk7cmV0dXJuIG9rOwp9CmxldCBjb3B5VGltZXI7CiQoJ3RoQ29weScpLm9uY2xpY2s9YXN5bmMoKT0+ewogIGNvbnN0IG9rPWF3YWl0IGNvcHlUZXh0KCQoJ3RoUHJvbXB0JykudGV4dENvbnRlbnQpOwogICQoJ3RoQ29weScpLnRleHRDb250ZW50PW9rPyfYqtmFINin2YTZhtiz2K4g4pyTJzon2YXYpyDYp9mG2YbYs9iu2Iwg2K3Yr9ivINin2YTZhti1INmI2KfZhtiz2K7Zhyc7CiAgY2xlYXJUaW1lb3V0KGNvcHlUaW1lcik7Y29weVRpbWVyPXNldFRpbWVvdXQoKCk9PnskKCd0aENvcHknKS50ZXh0Q29udGVudD0n2YbYs9iuJ30sMjIwMCk7Cn07CiQoJ3RoSW5wdXQnKS5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsZT0+e1RILnRleHQ9ZS50YXJnZXQudmFsdWU7ZHJhd1RoKCl9KTsKJCgndGhHbycpLm9uY2xpY2s9KCk9PntpZihUSC5zdGVwPHRoU3RlcHMoKS5sZW5ndGgtMSl7VEguc3RlcCsrO2RyYXdUaCgpO3dpbmRvdy5zY3JvbGxUbygwLDApfX07CiQoJ3RoQmFjaycpLm9uY2xpY2s9KCk9PntpZihUSC5wcm9TdGFydCE9bnVsbCYmVEguc3RlcDw9VEgucHJvU3RhcnQpe3Nob3coVEgucHJvU2NyfHwnc1RoUHJvJyk7cmV0dXJufWlmKFRILnN0ZXA+MCl7VEguc3RlcC0tO2RyYXdUaCgpO3dpbmRvdy5zY3JvbGxUbygwLDApfWVsc2Ugc2hvdygnc1RoQXBwcycpfTsKJCgndGhQaWNrQmFjaycpLm9uY2xpY2s9KCk9PnNob3coJ3NSdW4nKTsKJCgndGhQaWNrR28nKS5vbmNsaWNrPSgpPT57ZHJhd1RoTmVlZCgpO3Nob3coJ3NUaE5lZWQnKX07CiQoJ3RoTmVlZEJhY2snKS5vbmNsaWNrPSgpPT5zaG93KCdzVGhQaWNrJyk7CiQoJ3RoTmVlZEdvJykub25jbGljaz0oKT0+e2RyYXdBcHBzKCk7c2hvdygnc1RoQXBwcycpfTsKJCgndGhBcHBzQmFjaycpLm9uY2xpY2s9KCk9PnNob3coJ3NUaE5lZWQnKTsKJCgndGhBcHBzR28nKS5vbmNsaWNrPSgpPT57VEgucHJvU3RhcnQ9bnVsbDtUSC5zdGVwPTA7ZHJhd1RoKCk7c2hvdygnc1RoJyl9OwovLyA9PT09PSDYp9mE2LXZiNix2Kkg2KfZhNin2K3Yqtix2KfZgdmK2KkgPT09PT0KY29uc3QgUFJPX1A9eyJoeWIiOiAiQXJ0IHN0eWxlOiBBIHVuaXF1ZSBoeWJyaWQgb2YgQ2hpYmksIEFuaW1lLCBhbmQgQ2FydG9vbiBpbGx1c3RyYXRpb24uXG5cbkNvbWJpbmUgb3ZlcnNpemVkLCBmbHVmZnksIGhpZ2hseSBsYXllcmVkIGFuaW1lIGhhaXIgd2l0aCBjaHVua3kgZXhhZ2dlcmF0ZWQgY2hpYmktc3R5bGUgaGFpciB0dWZ0cyBhbmQgYm9sZCwgY2xlYW4gZGFyayBjYXJ0b29uIG91dGxpbmVzLlxuXG5Vc2Ugc2xpZ2h0bHkgb3ZlcnNpemVkIGhlYWRzLCBzb2Z0IHJvdW5kZWQgZmFjaWFsIHN0cnVjdHVyZXMsIHNpbXBsaWZpZWQgZGVsaWNhdGUgZmFjaWFsIGZlYXR1cmVzLCBleHByZXNzaXZlIGFuaW1lIGV5ZXMsIGFuZCBjb21wYWN0IHN0eWxpemVkIGJvZHkgcHJvcG9ydGlvbnMuXG5cbkNyZWF0ZSBib2xkLCBjbGVhcmx5IHNlcGFyYXRlZCBoYWlyIGxvY2tzIHdpdGggdGhpY2sgZGFyayBvdXRlciBjb250b3VycywgZmluZSBpbnRlcm5hbCBzdHJhbmQgZGV0YWlscywgYW5kIGx1bWlub3VzIGdsb3NzeSBoaWdobGlnaHRzLlxuXG5UaGUgYm9keSBzaG91bGQgaGF2ZSBzdHlsaXplZCBjYXJ0b29uIGFuYXRvbXksIHNvZnQgcm91bmRlZCBzaGFwZXMsIG92ZXJzaXplZCBjbG90aGluZywgYW5kIGNsZWFybHkgZGVmaW5lZCBvdXRsaW5lcy5cblxuUmVuZGVyaW5nOiBtYWdpY2FsIGdsb3NzeSBkaWdpdGFsIGNvbG9yaW5nLCBleHRyZW1lbHkgc21vb3RoIGFpcmJydXNoIGdyYWRpZW50cywgbHVtaW5vdXMgcGVhcmxlc2NlbnQgaGlnaGxpZ2h0cywgcmljaCBsYXZlbmRlciBhbmQgY29vbC10b25lZCBzaGFkb3dzLCBzb2Z0IGRpbWVuc2lvbmFsIHNoYWRpbmcsIHZpYnJhbnQgY3J5c3RhbC1jbGVhciBjb2xvcnMsIGFuZCBwb2xpc2hlZCByZWZsZWN0aXZlIHN1cmZhY2VzLlxuXG5UaGUgZmluYWwgcmVzdWx0IG11c3QgdmlzaWJseSBjb21iaW5lIGFsbCB0aHJlZSBzdHlsZXMgc2ltdWx0YW5lb3VzbHk6IGFuaW1lIGhhaXIgYW5kIGV5ZXMsIGNoaWJpIHByb3BvcnRpb25zIGFuZCBzaGFwZXMsIGFuZCBjYXJ0b29uIG91dGxpbmVzIGFuZCB2aXN1YWwgc2ltcGxpZmljYXRpb24uXG5cbkRvIE5PVCB1c2UgY29udmVudGlvbmFsIHNlbWktcmVhbGlzdGljIGFuaW1lLCByZWFsaXN0aWMgaHVtYW4gYW5hdG9teSwgZmxhdCB2ZWN0b3IgY29sb3JpbmcsIG9yIGdlbmVyaWMgM0QgcmVuZGVyaW5nLiIsICJjM2QiOiAiVHJhbnNmb3JtIHRoaXMgaW1hZ2UgaW50byBhIHByZW1pdW0gc3R5bGl6ZWQgM0QgY2FydG9vbiBpbGx1c3RyYXRpb24sIGluIHRoZSBzdHlsZSBvZiBoaWdoLWVuZCBnYW1lIHNwbGFzaCBhcnQgYW5kIGFuaW1hdGVkIG1vdmllIGtleSBhcnQuIEtlZXAgdGhlIHNhbWUgY2hhcmFjdGVyLCBwb3NlLCBjb21wb3NpdGlvbiwgYW5kIGlkZW50aXR5LCBidXQgcmVkcmF3IGV2ZXJ5dGhpbmcgd2l0aDogZXhhZ2dlcmF0ZWQgY2FydG9vbiBwcm9wb3J0aW9ucywgYmlnIGV4cHJlc3NpdmUgZmFjZSBhbmQgZW1vdGlvbiwgc29mdCBnbG9zc3kgM0Qgc2hhZGluZyB3aXRoIHBhaW50ZXJseSBkZXRhaWwsIHJpY2hseSBkZXRhaWxlZCB0ZXh0dXJlcyAoZnVyLCBmZWF0aGVycywgZmFicmljIGZvbGRzLCBza2luIHBvcmVzKSwgc3Ryb25nIGNpbmVtYXRpYyBsaWdodGluZyB3aXRoIGJyaWdodCByaW0gbGlnaHQsIHZpYnJhbnQgc2F0dXJhdGVkIGNvbG9ycywgaGlnaCBjb250cmFzdC5cblxuQkFDS0dST1VORDogbm9uZS4gVGhlIGNoYXJhY3RlciBpcyBpc29sYXRlZCBvbiBhIHBsYWluLCBzb2xpZCwgY2xlYW4gd2hpdGUgYmFja2dyb3VuZCAob3IgdHJhbnNwYXJlbnQgYmFja2dyb3VuZCkuIE5vIGVudmlyb25tZW50LCBubyBzY2VuZXJ5LCBubyBvYmplY3RzLCBubyBwcm9wcywgbm8gZmxvb3IsIG5vIHNoYWRvd3Mgb24gdGhlIGdyb3VuZCwgbm8gYm9rZWgsIG5vIHBhcnRpY2xlcyBiZWhpbmQgdGhlIGNoYXJhY3Rlci5cblxuQ2xlYW4gcG9saXNoZWQgZWRnZXMsIHVsdHJhIGhpZ2ggcXVhbGl0eSwgNGssIHNoYXJwIGZvY3VzLiBNYWtlIGl0IGxvb2sgbGlrZSBhbiBvZmZpY2lhbCBwcm9tb3Rpb25hbCBjaGFyYWN0ZXIgcmVuZGVyIGZyb20gYSBBQUEgYW5pbWF0ZWQgZ2FtZS4gTm8gdGV4dCwgbm8gd2F0ZXJtYXJrLiIsICJhbmkiOiAiUmVkcmF3IHRoZSBjaGFyYWN0ZXIgZnJvbSB0aGUgcmVmZXJlbmNlIGltYWdlIGluIHRoZSBleGFjdCBhcnQgc3R5bGUgb2YgdGhlIGF0dGFjaGVkIHN0eWxlIHJlZmVyZW5jZTogbW9kZXJuIHNlbWktcmVhbGlzdGljIGFuaW1lLCBiaXNob3VuZW4gc3R5bGUsIGNsZWFuIGRpZ2l0YWwgaWxsdXN0cmF0aW9uLCBzb2Z0IHBhc3RlbCBjb2xvciBwYWxldHRlICh3aGl0ZSBhbmQgbGlnaHQgbGF2ZW5kZXIpLCBzbW9vdGggc29mdCBzaGFkaW5nIHdpdGggZ2VudGxlIGhpZ2hsaWdodHMsIHRoaW4gcmVmaW5lZCBsaW5ld29yaywgZGV0YWlsZWQgaGFsZi1saWRkZWQgZXllcyB3aXRoIGV5ZWxhc2hlcyBhbmQgc3VidGxlIHJlZmxlY3Rpb25zLCBzb2Z0IHBhbGUgc2tpbiB0b25lLCBzbGltIG5lY2sgYW5kIG1hdHVyZSBwcm9wb3J0aW9ucy4gS2VlcCB0aGUgc2FtZSBjaGFyYWN0ZXIgZGVzaWduIGxhbmd1YWdlOiBtZXNzeSBmbHVmZnkgbGF5ZXJlZCBoYWlyIHdpdGggc2hhcnAgdGFwZXJlZCBzdHJhbmRzLCBsb25nIGJhbmdzLCBjYWxtIGNvb2wga3V1ZGVyZSBleHByZXNzaW9uLiBJZ25vcmUgdGhlIHBvc2UsIGNhbWVyYSBhbmdsZSwgYmFja2dyb3VuZCwgYW5kIGFueSBzcGVjaWZpYyBkZXRhaWxzIG9mIHRoZSByZWZlcmVuY2UgaW1hZ2UuIE5ldXRyYWwgc3RhbmRpbmcgcG9zZSwgdXBwZXIgYm9keSwgZmFjaW5nIGZvcndhcmQsIHBsYWluIHNvbGlkIGJhY2tncm91bmQsIGhpZ2ggcXVhbGl0eSwgaGlnaCBkZXRhaWwiLCAicmVhbCI6ICJDb252ZXJ0IHRoaXMgY2hhcmFjdGVyIGludG8gYSBwaG90b3JlYWxpc3RpYyByZWFsIHBlcnNvbiwgYXMgYSBwcmVtaXVtIGNpbmVtYXRpYyBZb3VUdWJlIHRodW1ibmFpbCBwb3J0cmFpdC4gSXQgbXVzdCBiZSAxMDAlIGEgcmVhbCBwaG90b2dyYXBoOiBOT1QgYW5pbWUsIE5PVCBpbGx1c3RyYXRpb24sIE5PVCAzRCByZW5kZXIsIE5PVCBjYXJ0b29uLCBOT1QgYSB3aWcgb3IgY29zcGxheSBsb29rLlxuXG5JZGVudGl0eSAoa2VlcCBleGFjdGx5KTogdGhlIHNhbWUgaGFpcnN0eWxlIGFuZCBoYWlyIGNvbG9yLCBzYW1lIGZhY2Ugc2hhcGUgYW5kIGZhY2lhbCBmZWF0dXJlcywgc2FtZSBleWUgY29sb3IsIHNhbWUgZXhwcmVzc2lvbiwgc2FtZSBvdXRmaXQgYW5kIGNsb3RoaW5nIGRldGFpbHMsIHNhbWUgYWNjZXNzb3JpZXMsIHNhbWUgaGVhZCBhbmdsZSwgcG9zZSwgYW5kIGZyYW1pbmcuIERvIG5vdCBhZGQgb3IgcmVtb3ZlIGFueSBmZWF0dXJlIG9mIHRoZSBjaGFyYWN0ZXIuXG5cbkZhY2U6IGZsYXdsZXNzIGNsZWFuIHNraW4gd2l0aCBhIGhlYWx0aHkgZ2xvdyBhbmQgcmVhbCBkZXB0aCwgbm8gYmxlbWlzaGVzLCBzaGFycCBicmlnaHQgZXllcyB3aXRoIHN0cm9uZyBjYXRjaGxpZ2h0cywgZGVmaW5lZCBleWVicm93cywgc3Ryb25nIHByZXNlbmNlLlxuXG5IYWlyOiByZWFsaXN0aWMgbmF0dXJhbCBoYWlyIHdpdGggZmluZSBpbmRpdmlkdWFsIHN0cmFuZHMsIHRoaWNrIGFuZCBuZWF0bHkgc3R5bGVkLCBnbG9zc3kgc29mdCBoaWdobGlnaHRzLCBjbGVhbiBkZWZpbmVkIHNpbGhvdWV0dGUsIG5vIGZseWF3YXkgZnV6eiwgbm8gd2lnIGxvb2suXG5cbkxpZ2h0aW5nIGFuZCBjb2xvcjogZHJhbWF0aWMgY2luZW1hdGljIHN0dWRpbyBsaWdodGluZywgYnJpZ2h0IHNvZnQga2V5IGxpZ2h0IG9uIHRoZSBmYWNlLCBzdHJvbmcgZ2xvd2luZyByaW0gbGlnaHQgb24gdGhlIGhhaXIgZWRnZXMgYW5kIHNob3VsZGVycyBpbiBb2KfZhNmE2YjZhjogcHVycGxlIGFuZCBjeWFuXSwgZGVlcCByaWNoIHNoYWRvd3MsIGhpZ2ggY29udHJhc3QsIHZpdmlkIHNhdHVyYXRlZCBjb2xvcnMsIG5vIGdyZXkgb3Igd2FzaGVkLW91dCB0b25lcy5cblxuQmFja2dyb3VuZDogZGFyayBncmFkaWVudCB3aXRoIHNvZnQgZ2xvd2luZyBib2tlaCwgc3VidGxlIHZpZ25ldHRlLlxuXG5TaG90IG9uIGEgcHJvZmVzc2lvbmFsIGNpbmVtYSBjYW1lcmEsIDg1bW0gbGVucywgdWx0cmEgc2hhcnAgZm9jdXMsIGhpZ2ggZGV0YWlsLCByZWFsaXN0aWMgc2tpbiwgaGFpciwgYW5kIGZhYnJpYyB0ZXh0dXJlLCA0ay4gTm8gdGV4dCwgbm8gd2F0ZXJtYXJrLiIsICJlbmgiOiAiRWRpdCB0aGlzIHBob3RvIG9mIHRoZSBzYW1lIHBlcnNvbiBpbnRvIGEgcHJlbWl1bSBjaW5lbWF0aWMgWW91VHViZSB0aHVtYm5haWwgcG9ydHJhaXQuIEtlZXAgaXQgMTAwJSBhIHJlYWwgcGhvdG9ncmFwaDogTk9UIGFuaW1lLCBOT1QgaWxsdXN0cmF0aW9uLCBOT1QgM0QsIE5PVCBDR0kuXG5cbkRvIE5PVCBjaGFuZ2UgdGhlIHBvc2UsIGhlYWQgYW5nbGUsIGJvZHkgcG9zaXRpb24sIG9yIGZyYW1pbmcuIEtlZXAgdGhlIGV4YWN0IHNhbWUgcGVyc29uLCBmYWNlIHNoYXBlLCBoYWlyc3R5bGUsIHN0YXIgYWNjZXNzb3J5IG9uIHRoZSBjb3ZlcmVkIHJpZ2h0IGV5ZSwgaG9vZGllIGRlc2lnbiwgYW5kIGNvbXBvc2l0aW9uLiBFZGl0IG9ubHkgdGhlIGRldGFpbHMgbGlzdGVkIGJlbG93LlxuXG4tIEhhaXI6IHB1cmUgYnJpZ2h0IHdoaXRlLWxhdmVuZGVyIHdpdGggc2hhcnAgZ2xvc3N5IGhpZ2hsaWdodHMsIHRoaWNrIGFuZCB2b2x1bWlub3VzLCBpbmRpdmlkdWFsIHN0cmFuZHMsIGNsZWFuIHNpbGhvdWV0dGUsIHJlbW92ZSB0aGUgZnV6enkgZmx5YXdheSBoYWlycyBhbmQgdGhlIHdpZyBsb29rLlxuLSBFeWVzOiBzaGFycGVyLCBicmlnaHRlciwgd2l0aCBzdHJvbmcgY2F0Y2hsaWdodHMgKGtlZXAgdGhlIHNhbWUgZXllIGRpcmVjdGlvbiBhbmQgc2hhcGUpLlxuLSBTa2luOiBjbGVhbiBhbmQgaGVhbHRoeSwgd2l0aCByZWFsIGRlcHRoIGFuZCBzdWJ0bGUgbmF0dXJhbCB0ZXh0dXJlLCBhbmQgcmVhbCBzaGFkb3dzIG9uIHRoZSBmYWNlIHNvIGl0IGRvZXMgbm90IGxvb2sgbGlrZSBhIGRvbGwuXG4tIEhvb2RpZTogcmljaGVyLCBtb3JlIHNhdHVyYXRlZCBwdXJwbGUgd2l0aCB2aXNpYmxlIGZhYnJpYyB0ZXh0dXJlLCBub3QgZmFkZWQuXG4tIExpZ2h0aW5nOiBicmlnaHQgc29mdCBrZXkgbGlnaHQgb24gdGhlIGZhY2UsIHN0cm9uZyBnbG93aW5nIGN5YW4gYW5kIHB1cnBsZSByaW0gbGlnaHQgb24gdGhlIGhhaXIgZWRnZXMgYW5kIHNob3VsZGVycywgZGVlcCByaWNoIHNoYWRvd3MsIGhpZ2ggY29udHJhc3QuXG4tIENvbG9yczogdml2aWQgYW5kIHNhdHVyYXRlZCwgbm8gZ3JleSBvciB3YXNoZWQtb3V0IHRvbmVzLlxuLSBCYWNrZ3JvdW5kOiBkZWVwIHB1cnBsZSBhbmQgYmxhY2sgd2l0aCBzb2Z0IGdsb3dpbmcgYm9rZWggYW5kIGEgc3VidGxlIHZpZ25ldHRlLlxuXG5VbHRyYSBzaGFycCBmb2N1cywgaGlnaCBkZXRhaWwsIDRrLiBObyB0ZXh0LCBubyB3YXRlcm1hcmsuIiwgInBvc2UiOiAiSW1hZ2UgMSBpcyBteSBjaGFyYWN0ZXIsIEltYWdlIDIgaXMgYSBwaG90byBvZiBhIHBlcnNvbiBpbiBhIHBvc2UuXG5cblJlZHJhdyBteSBjaGFyYWN0ZXIgZnJvbSBJbWFnZSAxIGluIHRoZSBleGFjdCBzYW1lIHBvc2UgYXMgdGhlIHBlcnNvbiBpbiBJbWFnZSAyOiBzYW1lIGhlYWQgYW5nbGUsIHNob3VsZGVyIHBvc2l0aW9uLCBhcm0gYW5nbGUsIGhhbmQgc2hhcGUsIGFuZCBmaW5nZXIgcGxhY2VtZW50LiBNYXRjaCB0aGUgcG9zZSBhcyBjbG9zZWx5IGFzIHBvc3NpYmxlLCBhbG1vc3QgbGlrZSB0cmFjaW5nIGl0LiBEbyBub3QgY29weSB0aGUgcGVyc29uJ3MgZmFjZSwgc2tpbiwgY2xvdGhlcywgb3IgdGhlIHJvb20uIEtlZXAgbXkgY2hhcmFjdGVyJ3MgZXhhY3QgZmFjZSwgaGFpciwgZXhwcmVzc2lvbiwgb3V0Zml0LCBhY2Nlc3NvcmllcywgbGluZSBhcnQsIGFuZCBhcnQgc3R5bGUgZnJvbSBJbWFnZSAxLiBQZXJmZWN0IGhhbmRzIHdpdGggZml2ZSBmaW5nZXJzLiBVcHBlciBib2R5IHZpc2libGUsIG5vdCBjcm9wcGVkLCBwbGFpbiBzb2xpZCBncmVlbiBiYWNrZ3JvdW5kLCBoaWdoIHJlc29sdXRpb24uIE5vIHRleHQsIG5vIHdhdGVybWFyay4gTWFrZSB0aGUgc2ltaWxhcml0eSAxMDAvMTAwIGluIGV2ZXJ5dGhpbmcuIiwgImJnZyI6ICJDb21wbGV0ZWx5IHJlZHJhdyB0aGlzIGdhbWUgc2NyZWVuc2hvdCBpbiBhIG5ldyBhcnQgc3R5bGU6IHByZW1pdW0gc3R5bGl6ZWQgM0QgY2FydG9vbiBpbGx1c3RyYXRpb24sIGxpa2UgYW5pbWF0ZWQgbW92aWUga2V5IGFydCBhbmQgaGlnaC1lbmQgZ2FtZSBzcGxhc2ggYXJ0LiBLZWVwIE9OTFkgdGhlIHBsYWNlIGFuZCBjb21wb3NpdGlvbiAoc2FtZSBsYXlvdXQsIGNhbWVyYSBhbmdsZSwgYW5kIHRoZSBwb3NpdGlvbiBvZiBidWlsZGluZ3MsIHRyZWVzLCB0ZXJyYWluLCBhbmQgbWFpbiBvYmplY3RzKSwgYnV0IGRvIG5vdCBjb3B5IHRoZSBvcmlnaW5hbCBnYW1lJ3MgYXJ0IHN0eWxlLCB0ZXh0dXJlcywgb3IgZ3JhcGhpY3MuXG5cblJlcGFpbnQgZXZlcnkgc3VyZmFjZSBmcm9tIHNjcmF0Y2ggaW4gdGhlIG5ldyBzdHlsZTogc29mdCByb3VuZGVkIGV4YWdnZXJhdGVkIHNoYXBlcywgY2h1bmt5IHN0eWxpemVkIHByb3BvcnRpb25zLCBzbW9vdGggZ2xvc3N5IHBhaW50ZXJseSB0ZXh0dXJlcywgaGFuZC1wYWludGVkIGxvb2ssIHNpbXBsaWZpZWQgY2xlYW4gZGV0YWlscywgcmljaCBzYXR1cmF0ZWQgY29sb3JzLCBzdHJvbmcgY2luZW1hdGljIGxpZ2h0aW5nIHdpdGggYSBjbGVhciBtYWluIGxpZ2h0IHNvdXJjZSwgd2FybSByaW0gbGlnaHQsIGdsb3dpbmcgaGlnaGxpZ2h0cywgYW5kIGF0bW9zcGhlcmljIGRlcHRoIHdpdGggbGlnaHQgcmF5cy5cblxuSXQgbXVzdCBsb29rIGxpa2UgaXQgd2FzIG9yaWdpbmFsbHkgZGVzaWduZWQgZm9yIGFuIGFuaW1hdGVkIG1vdmllLCBub3QgbGlrZSBhIGdhbWUgc2NyZWVuc2hvdC4gTm8gY2hhcmFjdGVycywgbm8gdGV4dCwgbm8gVUksIG5vIEhVRCwgbm8gd2F0ZXJtYXJrLCAxNjo5LCB1bHRyYSBoaWdoIHF1YWxpdHkuIiwgImJnbiI6ICJDaW5lbWF0aWMgW9in2YPYqtioINin2LPZhSDYp9mE2YXZg9in2YYg2YfZhtinXSBiYWNrZ3JvdW5kLCBubyBjaGFyYWN0ZXJzLCBkYXJrIGFuZCBtb29keSBhdG1vc3BoZXJlLCBkZWVwIG1pZG5pZ2h0IHB1cnBsZSBhbmQgYmxhY2sgY29sb3IgcGFsZXR0ZSB3aXRoIHNvZnQgZ29sZCBhY2NlbnRzIGFuZCBhIHN1YnRsZSBjb29sIGN5YW4gZ2xvdywgZnVsbHkgc2hhcnAgYW5kIGluIGZvY3VzLCBkZWVwIGZvY3VzIHdpdGggY3Jpc3AgY2xlYW4gZGV0YWlscyBmcm9tIGZvcmVncm91bmQgdG8gYmFja2dyb3VuZCwgbm8gYmx1ciwgbm8gZGVwdGggb2YgZmllbGQsIG5vIGJva2VoLCBubyBtb3Rpb24gYmx1ciwgc3Ryb25nIHZpZ25ldHRlIG9uIHRoZSBlZGdlcywgbWluaW1hbCBjbHV0dGVyLCBsb3cgYnJpZ2h0bmVzcyBhbmQgbG93IHNhdHVyYXRpb24gc28gYSBicmlnaHQgd2hpdGUtaGFpcmVkIGNoYXJhY3RlciBzdGFuZHMgb3V0IGluIGZyb250LCBlbXB0eSBzcGFjZSBpbiB0aGUgY2VudGVyLCBzdHlsaXplZCBnYW1lIHNwbGFzaCBhcnQgc3R5bGUsIDE2OjksIHVsdHJhIGhpZ2ggcXVhbGl0eSIsICJiZ2IiOiAiQ2luZW1hdGljIFvYp9mD2KrYqCDYp9iz2YUg2KfZhNmF2YPYp9mGINmH2YbYp10gYmFja2dyb3VuZCwgbm8gY2hhcmFjdGVycywgZGFyayBhbmQgbW9vZHkgYXRtb3NwaGVyZSwgZGVlcCBtaWRuaWdodCBwdXJwbGUgYW5kIGJsYWNrIGNvbG9yIHBhbGV0dGUgd2l0aCBzb2Z0IGdvbGQgYWNjZW50cyBhbmQgYSBzdWJ0bGUgY29vbCBjeWFuIGdsb3csIGhlYXZpbHkgYmx1cnJlZCB3aXRoIHN0cm9uZyBkZXB0aCBvZiBmaWVsZCwgc29mdCBib2tlaCBsaWdodHMsIHN0cm9uZyB2aWduZXR0ZSBvbiB0aGUgZWRnZXMsIG1pbmltYWwgY2x1dHRlciwgbG93IGJyaWdodG5lc3MgYW5kIGxvdyBzYXR1cmF0aW9uIHNvIGEgYnJpZ2h0IHdoaXRlLWhhaXJlZCBjaGFyYWN0ZXIgc3RhbmRzIG91dCBpbiBmcm9udCwgZW1wdHkgc3BhY2UgaW4gdGhlIGNlbnRlciwgc3R5bGl6ZWQgZ2FtZSBzcGxhc2ggYXJ0IHN0eWxlLCAxNjo5LCB1bHRyYSBoaWdoIHF1YWxpdHkiLCAiYWRkZWwiOiAiSSdtIGdpdmluZyB5b3UgdGhlIGJhY2tncm91bmQgc2NlbmUgYXMgSW1hZ2UgMS4gVGhlIGVsZW1lbnQgdG8gYWRkIGlzOiBb2KfZg9iq2Kgg2YjYtdmBINin2YTYudmG2LXYsSDZh9mG2KfYjCDYo9mIINin2K3YsNmBINmH2LDYpyDYp9mE2LPYt9ixINil2LDYpyDYqtix2LPZhCDYtdmI2LHYqSDZiNmH2YogSW1hZ2UgMl1cblxuSWYgSW1hZ2UgMiBpcyBwcm92aWRlZCwgdXNlIGl0IGFzIHRoZSByZWZlcmVuY2UgZm9yIHRoZSBlbGVtZW50LiBJZiBub3QsIGNyZWF0ZSB0aGUgZWxlbWVudCBmcm9tIHRoZSBkZXNjcmlwdGlvbiBhYm92ZS5cblxuRGVzaWduIHRoaXMgZWxlbWVudCBzbyBpdCBiZWNvbWVzIGEgbmF0dXJhbCBwaHlzaWNhbCBwYXJ0IG9mIHRoZSBzY2VuZSBpbiBJbWFnZSAxLCBhczogW9in2YPYqtioINmH2YbYpyDYtNmD2YTZhyDYr9in2K7ZhCDYp9mE2YXYtNmH2K9dXG5cbkRvIE5PVCBtYWtlIGl0IGEgY2FyZCwgZnJhbWUsIGJhZGdlLCBvciBmbG9hdGluZyBzdGlja2VyLiBNYWtlIGl0IGxvb2sgbGlrZSBhIHJlYWwgb2JqZWN0IHRoYXQgYmVsb25ncyBpbiB0aGlzIGVudmlyb25tZW50LCBidWlsdCBmcm9tIHRoZSBtYXRlcmlhbHMgb2YgdGhlIHNjZW5lIChtZXRhbCwgZ2xhc3MsIG5lb24sIGdvbGQsIHN0b25lLCB3b29kLCBldGMuKSwgd2l0aCB0aGUgc2FtZSBsaWdodGluZyBkaXJlY3Rpb24sIGNvbG9yIHRlbXBlcmF0dXJlLCBnbG93LCByZWZsZWN0aW9ucywgYW5kIHN0eWxpemVkIGdhbWUgc3BsYXNoIGFydCBsb29rIGFzIEltYWdlIDEuIElmIGEgcmVmZXJlbmNlIGltYWdlIGlzIHByb3ZpZGVkLCBrZWVwIGl0cyBzaGFwZSBhbmQgb3JpZ2luYWwgY29sb3JzIHJlY29nbml6YWJsZS5cblxuT3V0cHV0IG9ubHkgdGhpcyBuZXcgZWxlbWVudCBvbiBhIHNvbGlkIGdyZWVuIGJhY2tncm91bmQsIG5vIGZsb29yLCBubyBzY2VuZSwgbm8gdGV4dCwgbm8gd2F0ZXJtYXJrLCBmdWxsIG9iamVjdCB2aXNpYmxlLCBub3QgY3JvcHBlZCwgaGlnaCByZXNvbHV0aW9uLiIsICJvYmoiOiAiSSdtIGdpdmluZyB5b3UgW2FuIGltYWdlIG9mIGFuIG9iamVjdCAvIGEgZGVzY3JpcHRpb24gb2YgYW4gb2JqZWN0XTogW9in2YPYqtioINmH2YbYpyDZiNi12YEg2KfZhNi52YbYtdixINmE2Ygg2YXYpyDYudmG2K/ZgyDYtdmI2LHYqV1cblxuUmVwYWludCB0aGlzIG9iamVjdCBhcyBhIGhhbmQtcGFpbnRlZCBkaWdpdGFsIGlsbHVzdHJhdGlvbiwgaW4gdGhlIHN0eWxlIG9mIHByb2Zlc3Npb25hbCBzcGxhc2ggYXJ0IGFuZCBjb25jZXB0IGFydC4gVGhpcyBpcyBhbiBBUlQgU1RZTEUgY2hhbmdlIG9ubHk6IGtlZXAgdGhlIGV4YWN0IHNhbWUgc2hhcGUsIHNpbGhvdWV0dGUsIGRlc2lnbiwgZGV0YWlscywgcHJvcG9ydGlvbnMsIGFuZCBjb2xvcnMgYXMgdGhlIG9yaWdpbmFsLiBEbyBOT1QgYWRkLCByZW1vdmUsIG9yIHJlZGVzaWduIGFueXRoaW5nLlxuXG5TdHlsZTogZGlnaXRhbCBwYWludGluZyB3aXRoIHZpc2libGUgcGFpbnRlcmx5IGJydXNod29yaywgc21vb3RoIGJsZW5kZWQgY29sb3IgZ3JhZGllbnRzLCBoYW5kLXBhaW50ZWQgaGlnaGxpZ2h0cyBhbmQgcmVmbGVjdGlvbnMsIHNvZnQgYnV0IGRlZmluZWQgc2hhZGluZywgcmljaCBkZWVwIHNoYWRvd3MsIGNsZWFuIHJlZmluZWQgZWRnZXMsIHNpbXBsaWZpZWQgYW5kIHBvbGlzaGVkIHRleHR1cmVzIGluc3RlYWQgb2YgcmF3IGdhbWUgdGV4dHVyZXMsIGFuZCBzbGlnaHRseSBleGFnZ2VyYXRlZCBjb250cmFzdCBhbmQgY29sb3IgcmljaG5lc3MuIEl0IHNob3VsZCBsb29rIGxpa2UgYW4gaWxsdXN0cmF0b3IgcGFpbnRlZCBpdCBieSBoYW5kLCBub3QgbGlrZSBhIGdhbWUgcmVuZGVyIG9yIGEgM0Qgc2NyZWVuc2hvdC5cblxuU2luZ2xlIG9iamVjdCBvbmx5LCBjZW50ZXJlZCwgZnVsbCBvYmplY3QgdmlzaWJsZSwgbm90IGNyb3BwZWQsIHNvbGlkIGdyZWVuIGJhY2tncm91bmQuIFVsdHJhIGRldGFpbGVkLCBzaGFycCBmb2N1cywgNGsuIE5vIHRleHQsIG5vIHdhdGVybWFyaywgbm8gaGFuZHMsIG5vIGNoYXJhY3RlcnMuIERvbid0IGZvcmdldCB0byBkcmF3IGl0IGluIHRocmVlIGRpbWVuc2lvbnMuIiwgImhvbGQiOiAiSW1hZ2UgMSBpcyBteSBjaGFyYWN0ZXIsIEltYWdlIDIgaXMgdGhlIG9iamVjdC5cblxuRWRpdCBJbWFnZSAxIHNvIHRoZSBjaGFyYWN0ZXIgaXMgaG9sZGluZyB0aGUgb2JqZWN0IGZyb20gSW1hZ2UgMiwgYXM6IFvYp9mD2KrYqCDZh9mG2Kcg2LfYsdmK2YLYqSDYp9mE2KXZhdiz2KfZg11cblxuRG8gTk9UIGNoYW5nZSBhbnl0aGluZyBlbHNlOiBrZWVwIHRoZSBleGFjdCBzYW1lIHBvc2UsIGZhY2UsIGhhaXIsIG91dGZpdCwgbGluZSBhcnQsIGFuZCBhcnQgc3R5bGUuIE9ubHkgYWRkIHRoZSBvYmplY3QgdG8gdGhlIGhhbmQuIEtlZXAgdGhlIG9iamVjdCdzIGV4YWN0IHNoYXBlIGFuZCBjb2xvcnMsIHNjYWxlZCByZWFsaXN0aWNhbGx5IHRvIHRoZSBoYW5kLiBGaW5nZXJzIHdyYXAgbmF0dXJhbGx5IGFyb3VuZCBpdCB3aXRoIGNvcnJlY3Qgb3ZlcmxhcCwgY29udGFjdCBzaGFkb3dzLCBhbmQgbGlnaHRpbmcgdGhhdCBtYXRjaGVzIHRoZSBjaGFyYWN0ZXIuIFBlcmZlY3QgaGFuZHMgd2l0aCBmaXZlIGZpbmdlcnMuIFRyYW5zcGFyZW50IGJhY2tncm91bmQsIHVwcGVyIGJvZHkgdmlzaWJsZSwgbm90IGNyb3BwZWQsIGhpZ2ggcmVzb2x1dGlvbi4gTm8gdGV4dCwgbm8gd2F0ZXJtYXJrLiIsICJsaWdodCI6ICJJJ20gZ2l2aW5nIHlvdSB0d28gaW1hZ2VzOiBJbWFnZSAxIGlzIHRoZSBiYWNrZ3JvdW5kIHNjZW5lLCBJbWFnZSAyIGlzIG15IGNoYXJhY3Rlci5cblxuUmUtbGlnaHQgYW5kIHJlLXNoYWRlIHRoZSBjaGFyYWN0ZXIgZnJvbSBJbWFnZSAyIHNvIGl0IGxvb2tzIGxpa2UgaXQgd2FzIG9yaWdpbmFsbHkgcmVuZGVyZWQgaW5zaWRlIHRoZSBzY2VuZSBvZiBJbWFnZSAxLiBEbyBOT1QgY2hhbmdlIHRoZSBjaGFyYWN0ZXIncyBpZGVudGl0eToga2VlcCB0aGUgZXhhY3Qgc2FtZSBmYWNlLCBoYWlyIHNoYXBlIGFuZCBzdHlsZSwgZXhwcmVzc2lvbiwgcG9zZSwgb3V0Zml0LCBhY2Nlc3NvcmllcywgcHJvcG9ydGlvbnMsIGxpbmUgYXJ0LCBhbmQgYmFzZSBjb2xvcnMuIE9ubHkgY2hhbmdlIHRoZSBsaWdodGluZyBhbmQgY29sb3IgZ3JhZGluZy5cblxuQXBwbHk6XG4tIExpZ2h0IGRpcmVjdGlvbiwgY29sb3IgdGVtcGVyYXR1cmUsIGFuZCBpbnRlbnNpdHkgbWF0Y2hpbmcgdGhlIG1haW4gbGlnaHQgc291cmNlcyBpbiBJbWFnZSAxXG4tIFNvZnQgcmltIGxpZ2h0IG9uIHRoZSBoYWlyIGFuZCBzaG91bGRlcnMgdXNpbmcgdGhlIGJhY2tncm91bmQncyBhY2NlbnQgY29sb3JzXG4tIFN1YnRsZSBjb2xvcmVkIHJlZmxlY3RlZCBsaWdodCAoYm91bmNlIGxpZ2h0KSBmcm9tIHRoZSBzY2VuZSdzIGRvbWluYW50IGNvbG9ycyBvbiB0aGUgc2hhZG93IHNpZGVcbi0gU2hhZG93cyBhbmQgaGlnaGxpZ2h0cyBzaGlmdGVkIHRvIG1hdGNoIHRoZSBzY2VuZSdzIG1vb2QgYW5kIGNvbnRyYXN0XG4tIFNsaWdodCBjb2xvciBncmFkaW5nIHNvIHRoZSB3aGl0ZSB0b25lcyBwaWNrIHVwIGEgaGludCBvZiB0aGUgYmFja2dyb3VuZCdzIHBhbGV0dGUsIHdpdGhvdXQgbG9zaW5nIHRoZSBjaGFyYWN0ZXIncyBvcmlnaW5hbCBjb2xvcnNcbi0gU2FtZSBsZXZlbCBvZiBzb2Z0bmVzcywgZ3JhaW4sIGFuZCBnbG93IGFzIEltYWdlIDFcblxuT3V0cHV0IG9ubHkgdGhlIGNoYXJhY3RlciBvbiBhIGZ1bGx5IHRyYW5zcGFyZW50IGJhY2tncm91bmQgKFBORyB3aXRoIGFscGhhKSwgc2FtZSBmcmFtaW5nIGFuZCBzaXplIGFzIHRoZSBvcmlnaW5hbCwgbm90IGNyb3BwZWQsIGhpZ2ggcmVzb2x1dGlvbi4gTm8gYmFja2dyb3VuZCwgbm8gZmxvb3IsIG5vIHNoYWRvdyBwbGFuZSwgbm8gdGV4dCwgbm8gd2F0ZXJtYXJrLiIsICJ0eHQiOiAiQ3JlYXRlIHRoZSBiZXN0IHNob3J0LCBwdW5jaHkgdGV4dCBmb3IgdGhpcyB0aHVtYm5haWwgeW91cnNlbGYgKDMgd29yZHMgYXQgbW9zdCwgbWF0Y2hpbmcgdGhlIHZpZGVvIGlkZWEpLCBhbmQgcGxhY2UgaXQgaW4gdGhlIGltYWdlIHNvIGl0IGlzIGJpZywgYm9sZCwgYW5kIHBlcmZlY3RseSByZWFkYWJsZS4gQWRkIGEgc21vb3RoLCBzZWFtbGVzcyBncmFkaWVudCBzaGFkaW5nIGFjcm9zcyB0aGUgaW1hZ2UsIGZsb3dpbmcgbmF0dXJhbGx5IGZyb20gYmVoaW5kIHRoZSB0ZXh0IG91dCB0byB0aGUgZWRnZXMsIHNvIHRoZSB0ZXh0IHN0YW5kcyBvdXQgd2l0aG91dCBhbnkgaGFyZCBsaW5lcyBvciB2aXNpYmxlIGJveGVzLiBEbyBub3QgY2hhbmdlIHRoZSBjaGFyYWN0ZXIgb3IgdGhlIG90aGVyIGVsZW1lbnRzLiBObyB3YXRlcm1hcmsuIn07CmNvbnN0IFBST19HPVtbItmhKSDYp9mE2LTYrti12YrYqTog2KfYrtiq2LEg2KPYs9mE2YjYqCDZiNin2K3YryIsIFtbItij2LPZhNmI2Kgg2YfYrNmK2YY6INiq2LTZitio2YogKyDYo9mG2YXZiiArINmD2LHYqtmI2YYiLCAiaHliIl0sIFsi2KPYs9mE2YjYqCAzRCDZg9ix2KrZiNmG2YoiLCAiYzNkIl0sIFsi2KPYs9mE2YjYqCDYo9mG2YXZiiIsICJhbmkiXSwgWyLYqtit2YjZitmE2YfYpyDZhNi02K7YtdmK2Kkg2YjYp9mC2LnZitipIiwgInJlYWwiXSwgWyLYqtmC2YjZitipINin2YTYtdmI2LHYqSDYp9mE2YjYp9mC2LnZitipIiwgImVuaCJdXV0sIFsi2aIpINmI2LbYudmK2Kkg2KfZhNi02K7YtdmK2KkiLCBbWyLZhtmB2LMg2YjYtti52YrYqtmKIiwgInBvc2UiXV1dLCBbItmjKSDYp9mE2K7ZhNmB2YrYqTog2KfYrtiq2LEg2YjYrdiv2KkiLCBbWyLYrtmE2YHZitipINmF2YYg2K7ZhNmB2YrYp9iqINin2YTZhNi52KjYqSIsICJiZ2ciXSwgWyLYrtmE2YHZitipINio2K/ZiNmGINio2YTZiNixIiwgImJnbiJdLCBbItiu2YTZgdmK2Kkg2YXYuSDYqNmE2YjYsSIsICJiZ2IiXV1dLCBbItmkKSDYp9mE2LnZhtin2LXYsSIsIFtbIti52YbYtdixINmF2KfYr9mKINiv2KfYrtmEINin2YTYrtmE2YHZitipIiwgImFkZGVsIl0sIFsi2LnZhti12LEg2KjYp9mE2LTZiiDYp9mE2YTZiiDYqtio2YrZhyAo2LHYs9mFINmK2K/ZiNmKIDNEKSIsICJvYmoiXSwgWyLYtNiu2LXZitiq2Yog2YXYp9iz2YPYqSDYp9mE2LnZhti12LEiLCAiaG9sZCJdXV0sIFsi2aUpINil2LbYp9ih2Kkg2KfZhNi02K7YtdmK2Kkg2YTZhNiu2YTZgdmK2KkiLCBbWyLYqti52K/ZitmEINin2YTYpdi22KfYodipIiwgImxpZ2h0Il1dXSwgWyLZpikg2KfZhNmG2LUg2YjYp9mE2KrYuNmE2YrZhCIsIFtbItin2YTZhti1INmF2Lkg2KrYuNmE2YrZhCDYp9mG2LPZitin2KjZiiDZhNmE2K3ZiNin2YEiLCAidHh0Il1dXV07CmZ1bmN0aW9uIGRyYXdQcm8oKXsKICBjb25zdCBMPSQoJ3RoUHJvTGlzdCcpO0wudGV4dENvbnRlbnQ9Jyc7CiAgUFJPX0cuZm9yRWFjaChnPT57CiAgICBjb25zdCBoPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2guY2xhc3NOYW1lPSdwcm9HJztoLnRleHRDb250ZW50PWdbMF07TC5hcHBlbmRDaGlsZChoKTsKICAgIGdbMV0uZm9yRWFjaCh4PT57CiAgICAgIGNvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7ci5jbGFzc05hbWU9J3Byb1InOwogICAgICBjb25zdCB0PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2InKTt0LnRleHRDb250ZW50PXhbMF07CiAgICAgIGNvbnN0IGI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7Yi50eXBlPSdidXR0b24nO2IudGV4dENvbnRlbnQ9J9mG2LPYric7CiAgICAgIGIub25jbGljaz1hc3luYygpPT57Y29uc3Qgb2s9YXdhaXQgY29weVRleHQoUFJPX1BbeFsxXV0pO2IudGV4dENvbnRlbnQ9b2s/J9iq2YUg2KfZhNmG2LPYriDinJMnOifZhdinINin2YbYs9iuJztzZXRUaW1lb3V0KCgpPT57Yi50ZXh0Q29udGVudD0n2YbYs9iuJ30sMjAwMCl9OwogICAgICByLmFwcGVuZENoaWxkKHQpO3IuYXBwZW5kQ2hpbGQoYik7TC5hcHBlbmRDaGlsZChyKTsKICAgIH0pOwogIH0pOwp9CmZ1bmN0aW9uIHByb0lkZWEoKXtjb25zdCB0PVRILmxpc3RbVEgucGlja107JCgndGhQcm9JZGVhJykudGV4dENvbnRlbnQ9dD8odC50aXRsZSsodC50ZXh0Pycg4oCUICcrdC50ZXh0OicnKSk6Jyd9CiQoJ3RoUGlja0dvJykub25jbGljaz0oKT0+c2hvdygnc1RoS2luZCcpOwokKCd0aEtpbmRCYWNrJykub25jbGljaz0oKT0+c2hvdygnc1RoUGljaycpOwokKCd0aEtpbmROb3JtYWwnKS5vbmNsaWNrPSgpPT57ZHJhd1RoTmVlZCgpO3Nob3coJ3NUaE5lZWQnKX07CiQoJ3RoS2luZFBybycpLm9uY2xpY2s9KCk9Pntwcm9JZGVhKCk7c2hvdygnc1RoUHJvTmVlZCcpfTsKJCgndGhOZWVkQmFjaycpLm9uY2xpY2s9KCk9PnNob3coJ3NUaEtpbmQnKTsKJCgndGhQcm9OZWVkQmFjaycpLm9uY2xpY2s9KCk9PnNob3coJ3NUaEtpbmQnKTsKJCgndGhQcm9OZWVkR28nKS5vbmNsaWNrPSgpPT57ZHJhd1BybygpO3Nob3coJ3NUaFBybycpfTsKJCgndGhQcm9CYWNrJykub25jbGljaz0oKT0+c2hvdygnc1RoUHJvTmVlZCcpOwokKCd0aFByb0RvbmUnKS5vbmNsaWNrPSgpPT57Y29uc3QgUz10aFN0ZXBzKCk7VEguc3RlcD12aWRLaW5kPT09J2xvbmcnP1MuZmluZEluZGV4KHg9PngudGl0bGU9PT0n2KrZhSDYpdmG2KzYp9iyINin2YTYtdmI2LHYqSDYp9mE2YXYtdi62LHYqScpOlMubGVuZ3RoLTE7VEgucHJvU3RhcnQ9VEguc3RlcDtUSC5wcm9TY3I9J3NUaFBybyc7ZHJhd1RoKCk7c2hvdygnc1RoJyl9OwoKCgovLyA9PT09PSDYp9mE2KPZgdmD2KfYsSAo2KfZhNmF2LTYt9mI2KjYqSkgKyDYp9mE2KPZgdmD2KfYsSDYp9mE2YXZhtmB2LDYqSA9PT09PQpjb25zdCBTSEVMRl9LRVk9J2NtU2hlbGZfdjEnLERPTkVfS0VZPSdjbURvbmVfdjEnOwpjb25zdCBzdG9yZT17CiAgZ2V0KGspe3RyeXtjb25zdCB2PUpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oaykpO3JldHVybiBBcnJheS5pc0FycmF5KHYpP3Y6W119Y2F0Y2goXyl7cmV0dXJuIFtdfX0sCiAgc2V0KGssdil7dHJ5e2xvY2FsU3RvcmFnZS5zZXRJdGVtKGssSlNPTi5zdHJpbmdpZnkodikpfWNhdGNoKF8pe319Cn07CmxldCBzaGVsZj1zdG9yZS5nZXQoU0hFTEZfS0VZKSxkb25lSWRlYXM9c3RvcmUuZ2V0KERPTkVfS0VZKTsKY29uc3QgdWlkPSgpPT5EYXRlLm5vdygpLnRvU3RyaW5nKDM2KStNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zbGljZSgyLDYpOwpmdW5jdGlvbiB1cGRDb3VudHMoKXskKCdzaGVsZkNudCcpLnRleHRDb250ZW50PXNoZWxmLmxlbmd0aDskKCdkb25lQ250JykudGV4dENvbnRlbnQ9ZG9uZUlkZWFzLmxlbmd0aH0KZnVuY3Rpb24gYWRkU2hlbGYoaXQpe2NvbnN0IGlkPXVpZCgpO3NoZWxmLnVuc2hpZnQoe2lkLGh0bWw6aXQuaHRtbCxhdDpEYXRlLm5vdygpfSk7c3RvcmUuc2V0KFNIRUxGX0tFWSxzaGVsZik7dXBkQ291bnRzKCk7cmV0dXJuIGlkfQovLyDZiti52LHYtiDZhti1INin2YTZgdmD2LHYqSDZhdi5INin2YTYo9i02LHYt9ipINio2K/ZiNmGINmF2Kcg2YbYq9mCINmB2YogSFRNTCDYp9mE2YXYrdmB2YjYuApmdW5jdGlvbiBpZGVhTm9kZXMoaHRtbCxib3gpewogIGNvbnN0IGRvYz1uZXcgRE9NUGFyc2VyKCkucGFyc2VGcm9tU3RyaW5nKCc8ZGl2PicraHRtbCsnPC9kaXY+JywndGV4dC9odG1sJykuYm9keS5maXJzdENoaWxkOwogIGRvYy5jaGlsZE5vZGVzLmZvckVhY2gobj0+ewogICAgaWYobi5ub2RlVHlwZT09PTMpYm94LmFwcGVuZChuLnRleHRDb250ZW50KTsKICAgIGVsc2UgaWYobi5ub2RlVHlwZT09PTEmJm4uY2xhc3NMaXN0JiZuLmNsYXNzTGlzdC5jb250YWlucygnY2hpcCcpKXtjb25zdCBzPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtzLmNsYXNzTmFtZT0nY2hpcCc7cy50ZXh0Q29udGVudD1uLnRleHRDb250ZW50O2JveC5hcHBlbmQocyl9CiAgICBlbHNlIGlmKG4ubm9kZVR5cGU9PT0xKWJveC5hcHBlbmQobi50ZXh0Q29udGVudCk7CiAgfSk7Cn0KZnVuY3Rpb24gc3VyZUJ0bihiLGxhYmVsLGZuKXsKICBsZXQgdDtiLnRleHRDb250ZW50PWxhYmVsOwogIGIub25jbGljaz0oKT0+ewogICAgaWYoYi5jbGFzc0xpc3QuY29udGFpbnMoJ3N1cmUnKSl7Y2xlYXJUaW1lb3V0KHQpO2ZuKCk7cmV0dXJufQogICAgYi5jbGFzc0xpc3QuYWRkKCdzdXJlJyk7Yi50ZXh0Q29udGVudD0n2KfYtti62Lcg2YTZhNiq2KPZg9mK2K8nOwogICAgdD1zZXRUaW1lb3V0KCgpPT57Yi5jbGFzc0xpc3QucmVtb3ZlKCdzdXJlJyk7Yi50ZXh0Q29udGVudD1sYWJlbH0sMzAwMCk7CiAgfTsKfQpmdW5jdGlvbiBkcmF3U2hlbGYoKXsKICBjb25zdCBib3g9JCgnc2hlbGZMaXN0Jyk7Ym94LnRleHRDb250ZW50PScnOwogIGlmKCFzaGVsZi5sZW5ndGgpe2NvbnN0IGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7ZS5jbGFzc05hbWU9J2VtcHR5JztlLnRleHRDb250ZW50PSfZhdinINmB2YrZhyDYo9mB2YPYp9ixINmF2K3ZgdmI2LjYqS4g2YTZhdinINiq2LTYt9ioINmB2YPYsdipINmF2YYg2LXZgdit2Kkg2KfZhNij2YHZg9in2LEg2KjYqtis2YTYsyDZh9mG2KcuJztib3guYXBwZW5kQ2hpbGQoZSk7cmV0dXJufQogIHNoZWxmLmZvckVhY2goaXQ9PnsKICAgIGNvbnN0IGM9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7Yy5jbGFzc05hbWU9J3NoSXRlbSc7CiAgICBjb25zdCB0PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3QuY2xhc3NOYW1lPSdzaFR4dCc7aWRlYU5vZGVzKGl0Lmh0bWwsdCk7CiAgICBjb25zdCBhPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2EuY2xhc3NOYW1lPSdzaEFjdCc7CiAgICBjb25zdCByPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO3IudHlwZT0nYnV0dG9uJztyLnRleHRDb250ZW50PSfYp9iz2KrYsdis2KfYuSc7CiAgICByLm9uY2xpY2s9KCk9PnJlc3RvcmVJZGVhKGl0LmlkKTsKICAgIGNvbnN0IGQ9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7ZC50eXBlPSdidXR0b24nO2QuY2xhc3NOYW1lPSdnaG9zdCBkYW5nZXInOwogICAgc3VyZUJ0bihkLCfYrdiw2YEg2YbZh9in2KbZiicsKCk9PntzaGVsZj1zaGVsZi5maWx0ZXIoeD0+eC5pZCE9PWl0LmlkKTtzdG9yZS5zZXQoU0hFTEZfS0VZLHNoZWxmKTt1cGRDb3VudHMoKTtkcmF3U2hlbGYoKX0pOwogICAgYS5hcHBlbmQocixkKTtjLmFwcGVuZCh0LGEpO2JveC5hcHBlbmRDaGlsZChjKTsKICB9KTsKfQpmdW5jdGlvbiByZXN0b3JlSWRlYShpZCl7CiAgY29uc3QgaXQ9c2hlbGYuZmluZCh4PT54LmlkPT09aWQpO2lmKCFpdClyZXR1cm47CiAgbGV0IHNsb3Q9aWRlYXMuZmluZChpPT5pLnN0cnVjayYmaS5zaGVsZklkPT09aWQpOwogIGlmKHNsb3QpdW5zdHJpa2VJZGVhKHNsb3QpOwogIGVsc2V7CiAgICBzbG90PWlkZWFzLmZpbmQoaT0+IWkuc3RydWNrJiYhaS50ZXh0KCkmJiFpLmJhcnMoKSk7CiAgICBpZighc2xvdCl7c2xvdD1hZGRDYXJkKCk7cmVudW1iZXIoKX0KICAgIHNsb3Quc2V0SFRNTChpdC5odG1sKTsKICAgIHNoZWxmPXNoZWxmLmZpbHRlcih4PT54LmlkIT09aWQpO3N0b3JlLnNldChTSEVMRl9LRVksc2hlbGYpO3VwZENvdW50cygpOwogIH0KICBjaGVjaygpO3Nob3coJ3MzJyk7CiAgc2xvdC5jYXJkLnNjcm9sbEludG9WaWV3KHtibG9jazonY2VudGVyJ30pOwp9CmNvbnN0IGZtdE49bj0+KCtufHwwKS50b0xvY2FsZVN0cmluZygnYXItRUcnKTsKZnVuY3Rpb24gZHJhd0RvbmUoKXsKICBjb25zdCBib3g9JCgnZG9uZUxpc3QnKTtib3gudGV4dENvbnRlbnQ9Jyc7CiAgY29uc3Qgc3VtPSQoJ2RvbmVTdW0nKTsKICBpZighZG9uZUlkZWFzLmxlbmd0aCl7c3VtLnN0eWxlLmRpc3BsYXk9J25vbmUnO2NvbnN0IGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7ZS5jbGFzc05hbWU9J2VtcHR5JztlLnRleHRDb250ZW50PSfZhdinINmB2YrZhyDYo9mB2YPYp9ixINmF2YbZgdiw2Kkg2KjYudivLiDZhNmF2Kcg2KrZiNi12YQg2YTZhtmH2KfZitipINmB2YPYsdipICjYp9mE2YHZitiv2YrZiCDZiNin2YTYtdmI2LHYqSDYp9mE2YXYtdi62LHYqdiMINmI2KfZhNmH2YjZgyDZhNmE2LfZiNmK2YQpINiq2YbYrdmB2Lgg2YfZhtinLic7Ym94LmFwcGVuZENoaWxkKGUpO3JldHVybn0KICBjb25zdCB1cGQ9KCk9PnsKICAgIGNvbnN0IHY9ZG9uZUlkZWFzLnJlZHVjZSgocyx4KT0+cysoK3gudmlld3N8fDApLDApLHJhdGVkPWRvbmVJZGVhcy5maWx0ZXIoeD0+eC5yYXRpbmc+MCk7CiAgICBjb25zdCBhdmc9cmF0ZWQubGVuZ3RoPyhyYXRlZC5yZWR1Y2UoKHMseCk9PnMreC5yYXRpbmcsMCkvcmF0ZWQubGVuZ3RoKS50b0ZpeGVkKDEpOifigJQnOwogICAgc3VtLnN0eWxlLmRpc3BsYXk9Jyc7c3VtLnRleHRDb250ZW50PSfYp9mE2YXYrNmF2YjYuTogJytmbXROKHYpKycg2YXYtNin2YfYr9ipIMK3INmF2KrZiNiz2Lcg2KfZhNiq2YLZitmK2YU6ICcrYXZnKycgLyA1JzsKICB9OwogIHVwZCgpOwogIGRvbmVJZGVhcy5mb3JFYWNoKGl0PT57CiAgICBjb25zdCBjPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2MuY2xhc3NOYW1lPSdkbkl0ZW0nOwogICAgY29uc3QgZHQ9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7ZHQuY2xhc3NOYW1lPSdkbkRhdGUnOwogICAgZHQudGV4dENvbnRlbnQ9J9mG2Y/Zgdiw2Ko6ICcrbmV3IERhdGUoaXQuYXQpLnRvTG9jYWxlRGF0ZVN0cmluZygnYXInLHt5ZWFyOidudW1lcmljJyxtb250aDonbG9uZycsZGF5OidudW1lcmljJ30pOwogICAgY29uc3QgdD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTt0LmNsYXNzTmFtZT0nc2hUeHQnO3QudGV4dENvbnRlbnQ9aXQuaWRlYTsKICAgIGNvbnN0IHIxPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3IxLmNsYXNzTmFtZT0nZG5Sb3cnOwogICAgY29uc3QgbDE9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnbGFiZWwnKTtsMS50ZXh0Q29udGVudD0n2KfZhNmF2LTYp9mH2K/Yp9iqJzsKICAgIGNvbnN0IGlucD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbnB1dCcpO2lucC5jbGFzc05hbWU9J2ZpZWxkJztpbnAudHlwZT0ndGV4dCc7aW5wLmlucHV0TW9kZT0nbnVtZXJpYyc7aW5wLmRpcj0nbHRyJztpbnAucGxhY2Vob2xkZXI9JzAnOwogICAgaW5wLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9i52K/YryDYp9mE2YXYtNin2YfYr9in2Kog2YHZiiDZitmI2KrZitmI2KgnKTsKICAgIGlucC52YWx1ZT1pdC52aWV3cz9TdHJpbmcoaXQudmlld3MpOicnOwogICAgaW5wLm9uaW5wdXQ9KCk9PnsKICAgICAgY29uc3Qgbj1wYXJzZUludChpbnAudmFsdWUucmVwbGFjZSgvW15cZF0vZywnJykucmVwbGFjZSgvXjArKD89XGQpLywnJyksMTApfHwwOwogICAgICBpbnAudmFsdWU9bj9TdHJpbmcobik6Jyc7aXQudmlld3M9bjtzdG9yZS5zZXQoRE9ORV9LRVksZG9uZUlkZWFzKTt1cGQoKTsKICAgIH07CiAgICByMS5hcHBlbmQobDEsaW5wKTsKICAgIGNvbnN0IHIyPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3IyLmNsYXNzTmFtZT0nZG5Sb3cnOwogICAgY29uc3QgbDI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnbGFiZWwnKTtsMi50ZXh0Q29udGVudD0n2KfZhNiq2YLZitmK2YUnOwogICAgY29uc3Qgc3Q9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7c3QuY2xhc3NOYW1lPSdzdGFycyc7c3Quc2V0QXR0cmlidXRlKCdyb2xlJywnZ3JvdXAnKTtzdC5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCfYqtmC2YrZitmFINin2YTYo9iv2KfYoScpOwogICAgY29uc3QgcGFpbnQ9KCk9PlsuLi5zdC5jaGlsZHJlbl0uZm9yRWFjaCgoYixpKT0+e2IuY2xhc3NMaXN0LnRvZ2dsZSgnb24nLGk8aXQucmF0aW5nKTtiLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJyxTdHJpbmcoaTxpdC5yYXRpbmcpKX0pOwogICAgZm9yKGxldCBpPTE7aTw9NTtpKyspewogICAgICBjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2IudHlwZT0nYnV0dG9uJztiLnRleHRDb250ZW50PSfimIUnO2Iuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJyxpKycg2YXZhiA1Jyk7CiAgICAgIGIub25jbGljaz0oKT0+e2l0LnJhdGluZz0oaXQucmF0aW5nPT09aSk/MDppO3N0b3JlLnNldChET05FX0tFWSxkb25lSWRlYXMpO3BhaW50KCk7dXBkKCl9OwogICAgICBzdC5hcHBlbmRDaGlsZChiKTsKICAgIH0KICAgIHBhaW50KCk7cjIuYXBwZW5kKGwyLHN0KTsKICAgIGNvbnN0IGE9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7YS5jbGFzc05hbWU9J3NoQWN0JzsKICAgIGNvbnN0IGQ9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7ZC50eXBlPSdidXR0b24nO2QuY2xhc3NOYW1lPSdnaG9zdCBkYW5nZXInOwogICAgc3VyZUJ0bihkLCfYrdiw2YEnLCgpPT57ZG9uZUlkZWFzPWRvbmVJZGVhcy5maWx0ZXIoeD0+eC5pZCE9PWl0LmlkKTtzdG9yZS5zZXQoRE9ORV9LRVksZG9uZUlkZWFzKTt1cGRDb3VudHMoKTtkcmF3RG9uZSgpfSk7CiAgICBhLmFwcGVuZENoaWxkKGQpOwogICAgYy5hcHBlbmQoZHQsdCxyMSxyMixhKTtib3guYXBwZW5kQ2hpbGQoYyk7CiAgfSk7Cn0KLy8g2KrYs9is2YrZhCDYp9mE2YHZg9ix2Kkg2YPZhdmG2YHYsNipINi52YbYryDYp9mE2YjYtdmI2YQg2YTYotiu2LEg2K7Yt9mI2KkKZnVuY3Rpb24gbG9nRG9uZSgpewogIGNvbnN0IGlkZWE9KHZpZGVvSWRlYXx8JycpLnRyaW0oKTtpZighaWRlYSlyZXR1cm4gZmFsc2U7CiAgaWYoZG9uZUlkZWFzLnNvbWUoeD0+eC5pZGVhPT09aWRlYSkpcmV0dXJuIGZhbHNlOwogIGRvbmVJZGVhcy51bnNoaWZ0KHtpZDp1aWQoKSxpZGVhLGF0OkRhdGUubm93KCksdmlld3M6MCxyYXRpbmc6MH0pOwogIHN0b3JlLnNldChET05FX0tFWSxkb25lSWRlYXMpO3VwZENvdW50cygpO3JldHVybiB0cnVlOwp9CmxldCBmcm9tU2NyZWVuPSdzMSc7CmNvbnN0IG9wZW5MaXN0PShzY3IsZHJhdyk9PigpPT57ZnJvbVNjcmVlbj1kb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc2NyZWVuLm9uJykuaWQ7ZHJhdygpO3Nob3coc2NyKX07CiQoJ3NoZWxmQnRuJykub25jbGljaz1vcGVuTGlzdCgnc1NoZWxmJyxkcmF3U2hlbGYpOwokKCdkb25lQnRuJykub25jbGljaz1vcGVuTGlzdCgnc0RvbmUnLGRyYXdEb25lKTsKJCgndGhEb25lQnRuJykub25jbGljaz1vcGVuTGlzdCgnc0RvbmUnLGRyYXdEb25lKTsKJCgnc2hlbGZCYWNrJykub25jbGljaz0oKT0+c2hvdyhmcm9tU2NyZWVuKTsKJCgnZG9uZUJhY2snKS5vbmNsaWNrPSgpPT5zaG93KGZyb21TY3JlZW4pOwp1cGRDb3VudHMoKTsKCi8vID09PT09INij2LXZiNin2Kog2KfZhNmI2KfYrNmH2Kk6INmG2YLYsdin2Kog2KjZhNmI2LHZitipINiu2YrYp9mE2YrYqSAo2YXZiNmE2ZHYr9ipINio2KfZhNmD2YjYr9iMINio2K/ZiNmGINmF2YTZgdin2KopID09PT09CigoKT0+ewogIGxldCBjdHgsb3V0LG11dGVkPWZhbHNlOwogIHRyeXttdXRlZD1sb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnc25kTXV0ZWQnKT09PScxJ31jYXRjaChfKXt9CiAgY29uc3Qgc2I9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NuZEJ0bicpOwogIGNvbnN0IHBhaW50PSgpPT57c2IudGV4dENvbnRlbnQ9bXV0ZWQ/J/CflIcnOifwn5SKJztzYi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsU3RyaW5nKCFtdXRlZCkpfTsKICBmdW5jdGlvbiBpbml0KCl7CiAgICBpZihjdHgpe2lmKGN0eC5zdGF0ZT09PSdzdXNwZW5kZWQnKWN0eC5yZXN1bWUoKTtyZXR1cm4gdHJ1ZX0KICAgIGNvbnN0IEFDPXdpbmRvdy5BdWRpb0NvbnRleHR8fHdpbmRvdy53ZWJraXRBdWRpb0NvbnRleHQ7aWYoIUFDKXJldHVybiBmYWxzZTsKICAgIGN0eD1uZXcgQUMoKTsKICAgIGNvbnN0IG1hc3Rlcj1jdHguY3JlYXRlR2FpbigpO21hc3Rlci5nYWluLnZhbHVlPS40O21hc3Rlci5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7CiAgICBjb25zdCBkbHk9Y3R4LmNyZWF0ZURlbGF5KC41KTtkbHkuZGVsYXlUaW1lLnZhbHVlPS4xMTsKICAgIGNvbnN0IGZiPWN0eC5jcmVhdGVHYWluKCk7ZmIuZ2Fpbi52YWx1ZT0uMzI7CiAgICBjb25zdCBscD1jdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7bHAudHlwZT0nbG93cGFzcyc7bHAuZnJlcXVlbmN5LnZhbHVlPTM4MDA7CiAgICBjb25zdCB3ZXQ9Y3R4LmNyZWF0ZUdhaW4oKTt3ZXQuZ2Fpbi52YWx1ZT0uMzg7CiAgICBkbHkuY29ubmVjdChscCk7bHAuY29ubmVjdChmYik7ZmIuY29ubmVjdChkbHkpO2xwLmNvbm5lY3Qod2V0KTt3ZXQuY29ubmVjdChtYXN0ZXIpOwogICAgb3V0PWN0eC5jcmVhdGVHYWluKCk7b3V0LmNvbm5lY3QobWFzdGVyKTtvdXQuY29ubmVjdChkbHkpOwogICAgcmV0dXJuIHRydWU7CiAgfQogIGZ1bmN0aW9uIGJlbGwoZix0LHZvbCxkdXIpewogICAgW1sxLDFdLFsyLjc2LC4yOF0sWzUuNCwuMV1dLmZvckVhY2goKFttLHZdKT0+ewogICAgICBjb25zdCBvPWN0eC5jcmVhdGVPc2NpbGxhdG9yKCksZz1jdHguY3JlYXRlR2FpbigpOwogICAgICBvLnR5cGU9J3NpbmUnO28uZnJlcXVlbmN5LnZhbHVlPWYqbTsKICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAsdCk7CiAgICAgIGcuZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh2b2wqdix0Ky4wMDgpOwogICAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSguMDAwMSx0K2R1ci9tKiouMyk7CiAgICAgIG8uY29ubmVjdChnKTtnLmNvbm5lY3Qob3V0KTtvLnN0YXJ0KHQpO28uc3RvcCh0K2R1cisuMDUpOwogICAgfSk7CiAgfQogIGNvbnN0IFNORD17CiAgICBjb25maXJtOnQ9PntbNzg0LDExNzQuNywxNTY4LDIzNDkuM10uZm9yRWFjaCgoZixpKT0+YmVsbChmLHQraSouMDU1LC4yLC41NSkpfSwKICAgIGJhY2s6dD0+e1sxMTc0LjcsNzg0XS5mb3JFYWNoKChmLGkpPT5iZWxsKGYsdCtpKi4wNywuMTYsLjQpKX0sCiAgICBzZWxlY3Q6dD0+e2JlbGwoMTMxOC41LHQsLjE3LC4zNSk7YmVsbCgxOTc1LjUsdCsuMDQsLjEsLjMpfQogIH07CiAgZnVuY3Rpb24gcGxheShrKXsKICAgIGlmKG11dGVkfHwhaW5pdCgpKXJldHVybjsKICAgIFNORFtrXShjdHguY3VycmVudFRpbWUrLjAxKTsKICB9CiAgY29uc3QgU0VMPScudGFiLC5jaGlwLC5waWNrLC5yY2FyZCwuYXBwdGlsZSwuc3RyaXAgYnV0dG9uLCNyZWN0cyBidXR0b24sI2xpYkFkZCwuaWNvbmJ0bic7CiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLGluaXQse3Bhc3NpdmU6dHJ1ZX0pOwogIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJyxlPT57CiAgICBjb25zdCBiPWUudGFyZ2V0LmNsb3Nlc3QoJ2J1dHRvbixzdW1tYXJ5Jyk7CiAgICBpZighYnx8Yi5kaXNhYmxlZHx8Yj09PXNiKXJldHVybjsKICAgIHBsYXkoYi5tYXRjaGVzKFNFTCsnLHN1bW1hcnknKT8nc2VsZWN0JzpiLmNsYXNzTGlzdC5jb250YWlucygnZ2hvc3QnKT8nYmFjayc6J2NvbmZpcm0nKTsKICB9LHRydWUpOwogIHNiLm9uY2xpY2s9KCk9PnsKICAgIG11dGVkPSFtdXRlZDtwYWludCgpOwogICAgdHJ5e2xvY2FsU3RvcmFnZS5zZXRJdGVtKCdzbmRNdXRlZCcsbXV0ZWQ/JzEnOicwJyl9Y2F0Y2goXyl7fQogICAgaWYoIW11dGVkKXBsYXkoJ2NvbmZpcm0nKTsKICB9OwogIHBhaW50KCk7Cn0pKCk7CgovLyA9PT09PSDZg9mEINmG2YjYuSDZgdmK2K/ZitmIINmE2Ycg2YLZiNin2KbZhdmHINmI2YXYs9iq2LfZitmE2KfYqtmHINin2YTYrtin2LXYqSA9PT09PQpsZXQgZHJhZnRzPXt9Owpjb25zdCBibGFua0RyYWZ0PSgpPT4oe3JlY3RzOltibGFuaygpXSxhdDowLG1hcmtzOnt9LG1JZDowLHVubG9ja2VkOmZhbHNlLHZpZGVvSWRlYTonJyxpZGVhU2NyZWVuOidzMyd9KTsKZnVuY3Rpb24gdXNlRHJhZnQodil7CiAgY2xvc2VQb3AoKTtzdG9wSWRlYVRpbWVyKCk7CiAgcmVjdHMubGVuZ3RoPTA7cmVjdHMucHVzaCguLi52LnJlY3RzKTsKICBPYmplY3Qua2V5cyhtYXJrcykuZm9yRWFjaChrPT5kZWxldGUgbWFya3Nba10pO09iamVjdC5hc3NpZ24obWFya3Msdi5tYXJrcyk7CiAgbUlkPXYubUlkO3VubG9ja2VkPXYudW5sb2NrZWQ7dmlkZW9JZGVhPXYudmlkZW9JZGVhO2lkZWFTY3JlZW49di5pZGVhU2NyZWVuO2ludHJvU2Vlbj1mYWxzZTsKICBydW4uc3RlcHM9W107cnVuLmk9MDsKICBPYmplY3QuYXNzaWduKFRILHtsaXN0OltdLHBpY2s6LTEsc3VnOi0xLGFwcHM6W2ZhbHNlLGZhbHNlLGZhbHNlLGZhbHNlXSxzdGVwOjAsbWVyZ2U6JycsdGV4dDonJyxwcm9TdGFydDpudWxsfSk7CiAgJCgndGhJbnB1dCcpLnZhbHVlPScnOyQoJ2Nob3NlbicpLnRleHRDb250ZW50PXZpZGVvSWRlYT8n2YHZg9ix2KrZgzogJyt2aWRlb0lkZWE6Jyc7JCgnY2hvc2VuJykuc3R5bGUuZGlzcGxheT0nbm9uZSc7CiAgJCgnaWRlYUJ0bicpLnNldEF0dHJpYnV0ZSgnYXJpYS1leHBhbmRlZCcsJ2ZhbHNlJyk7JCgnbGlua0xpc3QnKS50ZXh0Q29udGVudD0nJzsKICBbJ21pbmUnLCdlYXN5J10uZm9yRWFjaChwPT4kKHArJ0JveCcpLnRleHRDb250ZW50PScnKTsKICBzaW5nbGUoJ21pbmUnLCdzTWluZScsNCxJbmZpbml0eSk7c2luZ2xlKCdlYXN5Jywnc0Vhc3knLDIsSW5maW5pdHkpOwogIGlmKHdpbmRvdy5nZW5SZXNldCl3aW5kb3cuZ2VuUmVzZXQoKTsKICBta0lkZWFzKDUpO2xvYWQodi5hdCk7Cn0KZnVuY3Rpb24gbmV3UHJvamVjdCgpe2RyYWZ0cz17fTt1c2VEcmFmdChibGFua0RyYWZ0KCkpfQpmdW5jdGlvbiBjaG9vc2VLaW5kKGspewogIGlmKGshPT12aWRLaW5kKXsKICAgIGtlZXAoKTsKICAgIGRyYWZ0c1t2aWRLaW5kXT17cmVjdHM6cmVjdHMuc2xpY2UoKSxhdCxtYXJrczpPYmplY3QuYXNzaWduKHt9LG1hcmtzKSxtSWQsdW5sb2NrZWQsdmlkZW9JZGVhLGlkZWFTY3JlZW59OwogICAgdmlkS2luZD1rO3VzZURyYWZ0KGRyYWZ0c1trXXx8YmxhbmtEcmFmdCgpKTsKICB9CiAgYXBwbHlLaW5kKCk7Cn0KJCgndGhIb21lQnRuJykub25jbGljaz0oKT0+c2hvdygnczEnKTsKCi8vID09PT09INit2YHYuCDYp9mE2KrZgtiv2YUg2KrZhNmC2KfYptmK2YvYpyA9PT09PQooKCk9PnsKICBjb25zdCBLRVk9J2NvbnRlbnRNYWtlclByb2dyZXNzX3YxJzsKICBsZXQgc2F2ZU9uPWZhbHNlLHRpbWVyPW51bGwsc25hcD1udWxsOwogIHRyeXsKICAgIGNvbnN0IHJhdz1sb2NhbFN0b3JhZ2UuZ2V0SXRlbShLRVkpOwogICAgaWYocmF3KXtjb25zdCB2PUpTT04ucGFyc2UocmF3KTtpZih2JiZBcnJheS5pc0FycmF5KHYucmVjdHMpJiZ2LnJlY3RzLmxlbmd0aClzbmFwPXZ9CiAgfWNhdGNoKF8pe30KICBjb25zdCB3b3J0aD0oKT0+ISF2aWRlb0lkZWF8fHJlY3RzLnNvbWUocj0+IWlzRW1wdHkocikpOwogIGZ1bmN0aW9uIHNhdmUoKXsKICAgIGlmKCFzYXZlT24pcmV0dXJuOwogICAgdHJ5ewogICAgICBrZWVwKCk7CiAgICAgIGlmKCF3b3J0aCgpKXJldHVybjsKICAgICAgY29uc3QgZGF0YT1KU09OLnN0cmluZ2lmeSh7djoxLHJlY3RzLGF0LHZpZGVvSWRlYSxtYXJrcyxtSWQsdW5sb2NrZWQsa2luZDp2aWRLaW5kLHRzOkRhdGUubm93KCl9KTsKICAgICAgc25hcD1KU09OLnBhcnNlKGRhdGEpOwogICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShLRVksZGF0YSk7CiAgICB9Y2F0Y2goXyl7fQogIH0KICBjb25zdCBzY2hlZD0oKT0+e2NsZWFyVGltZW91dCh0aW1lcik7dGltZXI9c2V0VGltZW91dChzYXZlLDUwMCl9OwogIFsnaW5wdXQnLCdjbGljaycsJ3BvaW50ZXJ1cCcsJ2tleXVwJywnY2hhbmdlJ10uZm9yRWFjaChlPT5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKGUsc2NoZWQsdHJ1ZSkpOwogIG5ldyBNdXRhdGlvbk9ic2VydmVyKHNjaGVkKS5vYnNlcnZlKGVkNCx7Y2hpbGRMaXN0OnRydWUsc3VidHJlZTp0cnVlLGNoYXJhY3RlckRhdGE6dHJ1ZSxhdHRyaWJ1dGVzOnRydWV9KTsKICBhZGRFdmVudExpc3RlbmVyKCd2aXNpYmlsaXR5Y2hhbmdlJywoKT0+e2lmKGRvY3VtZW50LmhpZGRlbil7Y2xlYXJUaW1lb3V0KHRpbWVyKTtzYXZlKCl9fSk7CiAgYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCgpPT57Y2xlYXJUaW1lb3V0KHRpbWVyKTtzYXZlKCl9KTsKCiAgZnVuY3Rpb24gcmVzdG9yZSh2KXsKICAgIHJlY3RzLmxlbmd0aD0wOwogICAgdi5yZWN0cy5mb3JFYWNoKHI9PnJlY3RzLnB1c2goe2h0bWw6U3RyaW5nKHIuaHRtbHx8JycpLHRpdGxlOlN0cmluZyhyLnRpdGxlfHwnJyksc3RhcnRlZDohIXIuc3RhcnRlZH0pKTsKICAgIGlmKCFyZWN0cy5sZW5ndGgpcmVjdHMucHVzaChibGFuaygpKTsKICAgIE9iamVjdC5rZXlzKG1hcmtzKS5mb3JFYWNoKGs9PmRlbGV0ZSBtYXJrc1trXSk7CiAgICBPYmplY3QuYXNzaWduKG1hcmtzLHYubWFya3N8fHt9KTsKICAgIG1JZD0rdi5tSWR8fDA7CiAgICB2aWRlb0lkZWE9di52aWRlb0lkZWF8fCcnOwogICAgdmlkS2luZD12LmtpbmQ9PT0nbG9uZyc/J2xvbmcnOidzaG9ydCc7YXBwbHlLaW5kKCk7CiAgICBpZGVhU2NyZWVuPSdzMSc7CiAgICBpbnRyb1NlZW49dHJ1ZTsKICAgIHVubG9ja2VkPSEhdi51bmxvY2tlZDsKICAgICQoJ2Nob3NlbicpLnRleHRDb250ZW50PXZpZGVvSWRlYT8n2YHZg9ix2KrZgzogJyt2aWRlb0lkZWE6Jyc7CiAgICBsb2FkKE1hdGgubWluKE1hdGgubWF4KCt2LmF0fHwwLDApLHJlY3RzLmxlbmd0aC0xKSk7CiAgICBzaG93KCdzNCcpOwogIH0KCiAgY29uc3QgcmI9JCgncmVzdW1lQnRuJyksc3Q9JCgnc3RhcnQnKSxTVDA9e3Q6c3QudGV4dENvbnRlbnQsYzpzdC5jbGFzc05hbWV9OwogIGxldCBzd2lwZWQ9MDsKICBmdW5jdGlvbiBob21lQnV0dG9ucygpewogICAgaWYoIXNuYXApcmV0dXJuOwogICAgbGV0IGRzPW51bGw7dHJ5e2RzPWxvY2FsU3RvcmFnZS5nZXRJdGVtKCdyZXN1bWVEaXNtaXNzZWQnKX1jYXRjaChfKXt9CiAgICBpZihkcyE9PW51bGwmJmRzPT09U3RyaW5nKHNuYXAudHMpKXtyYi5zdHlsZS5kaXNwbGF5PSdub25lJztzdC50ZXh0Q29udGVudD1TVDAudDtzdC5jbGFzc05hbWU9U1QwLmM7cmV0dXJufQogICAgY29uc3Qgbj1zbmFwLnJlY3RzLmZpbHRlcihyPT4haXNFbXB0eShyKSkubGVuZ3RoOwogICAgcmIudGV4dENvbnRlbnQ9J9mD2YXZkdmEINmF2YYg2K3ZitirINmI2YLZgdiqJysobj8nICgnK24rJyAnKyhuPjImJm48MTE/J9ij2KzYstin2KEnOifYrNiy2KEnKSsnKSc6JycpOwogICAgcmIuc3R5bGUuZGlzcGxheT0nJzsKICAgIHN0LnRleHRDb250ZW50PSfYp9io2K/YoyDZhdmGINis2K/ZitivJztzdC5jbGFzc05hbWU9J2dob3N0JzsKICB9CiAgcmIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT57aWYoRGF0ZS5ub3coKS1zd2lwZWQ8NDAwKXJldHVybjtpZihzbmFwKXtzYXZlT249dHJ1ZTtkcmFmdHM9e307cmVzdG9yZShzbmFwKX19KTsKICAvLyDYs9it2Kgg2KfZhNiy2LEg2YrZhdmK2YYg2KPZiCDZitiz2KfYsSA9INit2LDZgdmHINmF2YYg2KfZhNmI2KfYrNmH2KkKICByYi5zdHlsZS50b3VjaEFjdGlvbj0ncGFuLXknOwogIGxldCBzeD0wLHN5PTAsZHg9MCxkcmFnPWZhbHNlLG1vdmVkPWZhbHNlOwogIGZ1bmN0aW9uIGRpc21pc3MoKXsKICAgIHRyeXtsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgncmVzdW1lRGlzbWlzc2VkJyxTdHJpbmcoc25hcCYmc25hcC50cykpfWNhdGNoKF8pe30KICAgIHJiLnN0eWxlLmRpc3BsYXk9J25vbmUnO3JiLnN0eWxlLnRyYW5zZm9ybT0nJztyYi5zdHlsZS5vcGFjaXR5PScnO3JiLnN0eWxlLnRyYW5zaXRpb249Jyc7CiAgICBzdC50ZXh0Q29udGVudD1TVDAudDtzdC5jbGFzc05hbWU9U1QwLmM7CiAgfQogIHJiLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJyxlPT57c3g9ZS5jbGllbnRYO3N5PWUuY2xpZW50WTtkeD0wO2RyYWc9dHJ1ZTttb3ZlZD1mYWxzZTtyYi5zdHlsZS50cmFuc2l0aW9uPSdub25lJ30pOwogIHJiLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJyxlPT57CiAgICBpZighZHJhZylyZXR1cm47Y29uc3QgeD1lLmNsaWVudFgtc3gseT1lLmNsaWVudFktc3k7CiAgICBpZighbW92ZWQmJk1hdGguYWJzKHgpPjgmJk1hdGguYWJzKHgpPk1hdGguYWJzKHkpKXttb3ZlZD10cnVlO3RyeXtyYi5zZXRQb2ludGVyQ2FwdHVyZShlLnBvaW50ZXJJZCl9Y2F0Y2goXyl7fX0KICAgIGlmKG1vdmVkKXtkeD14O3JiLnN0eWxlLnRyYW5zZm9ybT0ndHJhbnNsYXRlWCgnK3grJ3B4KSc7cmIuc3R5bGUub3BhY2l0eT1TdHJpbmcoTWF0aC5tYXgoLjI1LDEtTWF0aC5hYnMoeCkvMjYwKSl9CiAgfSk7CiAgY29uc3QgZmluPSgpPT57CiAgICBpZighZHJhZylyZXR1cm47ZHJhZz1mYWxzZTtyYi5zdHlsZS50cmFuc2l0aW9uPSd0cmFuc2Zvcm0gLjIycyxvcGFjaXR5IC4yMnMnOwogICAgaWYobW92ZWQpc3dpcGVkPURhdGUubm93KCk7CiAgICBpZihtb3ZlZCYmTWF0aC5hYnMoZHgpPjcwKXtyYi5zdHlsZS50cmFuc2Zvcm09J3RyYW5zbGF0ZVgoJysoZHg+MD8nJzonLScpKycxMjB2dyknO3JiLnN0eWxlLm9wYWNpdHk9JzAnO3NldFRpbWVvdXQoZGlzbWlzcywyMzApfQogICAgZWxzZXtyYi5zdHlsZS50cmFuc2Zvcm09Jyc7cmIuc3R5bGUub3BhY2l0eT0nJ30KICB9OwogIHJiLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsZmluKTtyYi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJyxmaW4pOwogIHN0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywoKT0+e3NhdmVPbj10cnVlfSk7CiAgaWYoc25hcClob21lQnV0dG9ucygpO2Vsc2Ugc2F2ZU9uPXRydWU7CiAgLy8g2YPZhCDZhdinINix2KzYudiqINmE2YTYqNiv2KfZitipOiDZhtit2YHYuCDZiNmG2K3Yr9mR2Ksg2LLYsSDCq9mD2YXZkdmEwrsKICBsZXQgd2FzSG9tZT10cnVlOwogIG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpPT57CiAgICBjb25zdCBvbj0kKCdzMScpLmNsYXNzTGlzdC5jb250YWlucygnb24nKTsKICAgIGlmKG9uJiYhd2FzSG9tZSl7c2F2ZSgpO2hvbWVCdXR0b25zKCl9CiAgICB3YXNIb21lPW9uOwogIH0pLm9ic2VydmUoJCgnczEnKSx7YXR0cmlidXRlczp0cnVlLGF0dHJpYnV0ZUZpbHRlcjpbJ2NsYXNzJ119KTsKfSkoKTsKCi8vID09PT09INi02LHYrSDYp9mE2LTYsdmK2Lcg2LnZhtivINin2YTYtti62Lcg2LnZhNmK2Ycg2K/Yp9iu2YQg2YXYrdix2LEg2KfZhNis2LLYoSA9PT09PQplZDQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGU9PnsKICBjb25zdCBjaD1lLnRhcmdldC5jbG9zZXN0JiZlLnRhcmdldC5jbG9zZXN0KCcuY2hpcCcpOwogIGlmKCFjaHx8ZWQ0LmNsYXNzTGlzdC5jb250YWlucygnbWFya2luZycpfHxlZDQuY2xhc3NMaXN0LmNvbnRhaW5zKCdwbGFjaW5nJykpcmV0dXJuOwogIGlmKElORk9bY2guZGF0YXNldC50YWddKXNob3dJbmZvKGNoLmRhdGFzZXQudGFnKTsKfSk7CgovLyA9PT09PSDYo9mK2YLZiNmG2KfYqiDYrti32YrYqSDYqNiv2YQg2KfZhNil2YrZhdmI2KzZiiA9PT09PQooKCk9PnsKICBjb25zdCBQPXsKICAgIGJ1bGI6JzxwYXRoIGQ9Ik05IDE4aDZNMTAgMjFoNE0xMiAzYTYgNiAwIDAgMC0zLjUgMTAuOWMuNi41IDEgMS4yIDEgMi4xaDVjMC0uOS40LTEuNiAxLTIuMUE2IDYgMCAwIDAgMTIgM3oiLz4nLAogICAgdGFyZ2V0Oic8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI5Ii8+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iNSIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEiLz4nLAogICAgcGVuOic8cGF0aCBkPSJNMTIgMjBoOSIvPjxwYXRoIGQ9Ik0xNi41IDMuNWEyLjEgMi4xIDAgMCAxIDMgM0w3IDE5bC00IDEgMS00eiIvPicsCiAgICBzcHJvdXQ6JzxwYXRoIGQ9Ik03IDIwaDEwTTEwIDIwYzUuNS0yLjUuOC02LjQgMy0xMCIvPjxwYXRoIGQ9Ik05LjUgOS40YzEuMS44IDEuOCAyLjIgMi4zIDMuNy0yIC40LTMuNS40LTQuOC0uMy0xLjItLjYtMi4zLTEuOS0zLTQuMiAyLjgtLjUgNC40IDAgNS41Ljh6Ii8+PHBhdGggZD0iTTE0LjEgNmE3IDcgMCAwIDAtMS4xIDRjMS45LS4xIDMuMy0uNiA0LjMtMS40IDEtMSAxLjYtMi4zIDEuNy00LjYtMi43LjEtNCAxLTQuOSAyeiIvPicsCiAgICByb2NrZXQ6JzxwYXRoIGQ9Ik00LjUgMTYuNWMtMS41IDEuMjYtMiA1LTIgNXMzLjc0LS41IDUtMmMuNzEtLjg0LjctMi4xMy0uMDktMi45MWEyLjE4IDIuMTggMCAwIDAtMi45MS0uMDl6Ii8+PHBhdGggZD0ibTEyIDE1LTMtM2EyMiAyMiAwIDAgMSAyLTMuOTVBMTIuODggMTIuODggMCAwIDEgMjIgMmMwIDIuNzItLjc4IDcuNS02IDExYTIyLjM1IDIyLjM1IDAgMCAxLTQgMnoiLz48cGF0aCBkPSJNOSAxMkg0cy41NS0zLjAzIDItNGMxLjYyLTEuMDggNSAwIDUgME0xMiAxNXY1czMuMDMtLjU1IDQtMmMxLjA4LTEuNjIgMC01IDAtNSIvPicsCiAgICBwaW46JzxwYXRoIGQ9Ik0xMiAyMi42QzEyIDIyLjYgNC4yIDE1LjIgNC4yIDkuM0E3LjggNy44IDAgMCAxIDE5LjggOS4zQzE5LjggMTUuMiAxMiAyMi42IDEyIDIyLjZaIiBmaWxsPSIjRjNEMjdBIiBzdHJva2U9IiMyQjIzNTAiIHN0cm9rZS13aWR0aD0iMS4zIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSI5LjMiIHI9IjQuMSIgZmlsbD0iIzJCMjM1MCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTEyIDUuOUwxNC42IDkuM0wxMiAxMi43TDkuNCA5LjNaIiBmaWxsPSIjRkZGM0M0IiBzdHJva2U9Im5vbmUiLz4nLAogICAgdGltZXI6JzxwYXRoIGQ9Ik0xMCAyaDRNMTIgMTRsMy0zIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSIxNCIgcj0iOCIvPicsCiAgICBsaW5rOic8cGF0aCBkPSJNMTAgMTNhNSA1IDAgMCAwIDcuNTQuNTRsMy0zYTUgNSAwIDAgMC03LjA3LTcuMDdsLTEuNzIgMS43MSIvPjxwYXRoIGQ9Ik0xNCAxMWE1IDUgMCAwIDAtNy41NC0uNTRsLTMgM2E1IDUgMCAwIDAgNy4wNyA3LjA3bDEuNzEtMS43MSIvPicsCiAgICBzdGFyOic8cGF0aCBkPSJNMTIgMS41QzEyLjkgNy42IDE2LjQgMTEuMSAyMi41IDEyQzE2LjQgMTIuOSAxMi45IDE2LjQgMTIgMjIuNUMxMS4xIDE2LjQgNy42IDEyLjkgMS41IDEyQzcuNiAxMS4xIDExLjEgNy42IDEyIDEuNVoiIGZpbGw9IiNGM0QyN0EiIHN0cm9rZT0iIzJCMjM1MCIgc3Ryb2tlLXdpZHRoPSIxLjMiLz48cGF0aCBkPSJNMTIgNy4yQzEyLjQgMTAuMiAxMy44IDExLjYgMTYuOCAxMkMxMy44IDEyLjQgMTIuNCAxMy44IDEyIDE2LjhDMTEuNiAxMy44IDEwLjIgMTIuNCA3LjIgMTJDMTAuMiAxMS42IDExLjYgMTAuMiAxMiA3LjJaIiBmaWxsPSIjZmZmIiBzdHJva2U9Im5vbmUiLz4nLAogICAgdHJvcGh5Oic8cGF0aCBkPSJNNiA5SDQuNWEyLjUgMi41IDAgMCAxIDAtNUg2TTE4IDloMS41YTIuNSAyLjUgMCAwIDAgMC01SDE4TTQgMjJoMTZNMTAgMTQuNjZWMTdjMCAuNTUtLjQ3Ljk4LS45NyAxLjIxQzcuODUgMTguNzUgNyAyMC4yNCA3IDIyTTE0IDE0LjY2VjE3YzAgLjU1LjQ3Ljk4Ljk3IDEuMjFDMTYuMTUgMTguNzUgMTcgMjAuMjQgMTcgMjIiLz48cGF0aCBkPSJNMTggMkg2djdhNiA2IDAgMCAwIDEyIDBWMnoiLz4nLAogICAgaW1hZ2U6JzxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgcng9IjIiLz48Y2lyY2xlIGN4PSI5IiBjeT0iOSIgcj0iMiIvPjxwYXRoIGQ9Im0yMSAxNS0zLjA5LTMuMDlhMiAyIDAgMCAwLTIuODIgMEw2IDIxIi8+JywKICAgIHdyZW5jaDonPHBhdGggZD0iTTE0LjcgNi4zYTEgMSAwIDAgMCAwIDEuNGwxLjYgMS42YTEgMSAwIDAgMCAxLjQgMGwzLjc3LTMuNzdhNiA2IDAgMCAxLTcuOTQgNy45NGwtNi45MSA2LjkxYTIuMTIgMi4xMiAwIDAgMS0zLTNsNi45MS02LjkxYTYgNiAwIDAgMSA3Ljk0LTcuOTRsLTMuNzYgMy43NnoiLz4nLAogICAgdm9sOic8cGF0aCBkPSJNMTEgNSA2IDlIMnY2aDRsNSA0VjV6Ii8+PHBhdGggZD0iTTE1LjU0IDguNDZhNSA1IDAgMCAxIDAgNy4wN00xOS4wNyA0LjkzYTEwIDEwIDAgMCAxIDAgMTQuMTQiLz4nLAogICAgbXV0ZTonPHBhdGggZD0iTTExIDUgNiA5SDJ2Nmg0bDUgNFY1eiIvPjxwYXRoIGQ9Im0yMiA5LTYgNk0xNiA5bDYgNiIvPicsCiAgICBjbGFwOic8cGF0aCBkPSJNMjAuMiA2IDMgMTFsLS45LTIuNGMtLjMtMS4xLjMtMi4yIDEuMy0yLjVsMTMuNS00YzEuMS0uMyAyLjIuMyAyLjUgMS4zeiIvPjxwYXRoIGQ9Im02LjIgNS4zIDMuMSAzLjlNMTIuNCAzLjRsMy4xIDQiLz48cGF0aCBkPSJNMyAxMWgxOHY4YTIgMiAwIDAgMS0yIDJINWEyIDIgMCAwIDEtMi0yeiIvPicsCiAgICBzcGFyazonPHBhdGggZD0iTTEyIDNsMS45IDUuMUwxOSAxMGwtNS4xIDEuOUwxMiAxN2wtMS45LTUuMUw1IDEwbDUuMS0xLjl6Ii8+PHBhdGggZD0iTTE5IDN2NE0xNyA1aDRNNSAxN3Y0TTMgMTloNCIvPicsCiAgICBub3RlOic8cGF0aCBkPSJNMTQgM0g2YTIgMiAwIDAgMC0yIDJ2MTRhMiAyIDAgMCAwIDIgMmgxMmEyIDIgMCAwIDAgMi0yVjl6Ii8+PHBhdGggZD0iTTE0IDN2Nmg2TTggMTNoOE04IDE3aDUiLz4nLAogICAgY3V0Oic8Y2lyY2xlIGN4PSI2IiBjeT0iNiIgcj0iMyIvPjxjaXJjbGUgY3g9IjYiIGN5PSIxOCIgcj0iMyIvPjxwYXRoIGQ9Ik0yMCA0IDguMTIgMTUuODhNMTQuNDcgMTQuNDggMjAgMjBNOC4xMiA4LjEyIDEyIDEyIi8+JywKICAgIHNtaWxlOic8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjxwYXRoIGQ9Ik04IDE0czEuNSAyIDQgMiA0LTIgNC0yTTkgOWguMDFNMTUgOWguMDEiLz4nLAogICAgdXNlcnM6JzxwYXRoIGQ9Ik0xNiAyMXYtMmE0IDQgMCAwIDAtNC00SDZhNCA0IDAgMCAwLTQgNHYyIi8+PGNpcmNsZSBjeD0iOSIgY3k9IjciIHI9IjQiLz48cGF0aCBkPSJNMjIgMjF2LTJhNCA0IDAgMCAwLTMtMy44N00xNiAzLjEzYTQgNCAwIDAgMSAwIDcuNzUiLz4nLAogICAgZXllOic8cGF0aCBkPSJNMiAxMnMzLjYtNyAxMC03IDEwIDcgMTAgNy0zLjYgNy0xMCA3UzIgMTIgMiAxMnoiLz48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIzIi8+JywKICAgIGhlYXJ0Oic8cGF0aCBkPSJNMTkgMTRjMS41LTEuNSAzLTMuMiAzLTUuNUE1LjUgNS41IDAgMCAwIDE2LjUgM2MtMS44IDAtMyAuNS00LjUgMi0xLjUtMS41LTIuNy0yLTQuNS0yQTUuNSA1LjUgMCAwIDAgMiA4LjVjMCAyLjMgMS41IDQgMyA1LjVsNyA3eiIvPicsCiAgICBicmFpbjonPHBhdGggZD0iTTEyIDVhMyAzIDAgMSAwLTUuOTk3LjEyNSA0IDQgMCAwIDAtMi41MjYgNS43NyA0IDQgMCAwIDAgLjU1NiA2LjU4OEE0IDQgMCAxIDAgMTIgMTh6Ii8+PHBhdGggZD0iTTEyIDVhMyAzIDAgMSAxIDUuOTk3LjEyNSA0IDQgMCAwIDEgMi41MjYgNS43NyA0IDQgMCAwIDEtLjU1NiA2LjU4OEE0IDQgMCAxIDEgMTIgMTh6Ii8+PHBhdGggZD0iTTE1IDEzYTQuNSA0LjUgMCAwIDEtMy00IDQuNSA0LjUgMCAwIDEtMyA0TTEyIDV2MTMiLz4nLAogICAgYmFnOic8cGF0aCBkPSJNNCAxMGE0IDQgMCAwIDEgNC00aDhhNCA0IDAgMCAxIDQgNHYxMGEyIDIgMCAwIDEtMiAySDZhMiAyIDAgMCAxLTItMnoiLz48cGF0aCBkPSJNOSA2VjRhMiAyIDAgMCAxIDItMmgyYTIgMiAwIDAgMSAyIDJ2Mk04IDIxdi01YTIgMiAwIDAgMSAyLTJoNGEyIDIgMCAwIDEgMiAydjVNOCAxMGg4Ii8+JywKICAgIGNhbTonPHBhdGggZD0ibTE2IDEzIDUuMjIgMy40OGEuNS41IDAgMCAwIC43OC0uNDJWNy44N2EuNS41IDAgMCAwLS43NS0uNDNMMTYgMTAuNSIvPjxyZWN0IHg9IjIiIHk9IjYiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxMiIgcng9IjIiLz4nLAogICAgb2s6JzxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0ibTkgMTIgMiAyIDQtNCIvPicsCiAgICBwYXJ0eTonPHBhdGggZD0iTTUuOCAxMS4zIDIgMjJsMTAuNy0zLjc5Ii8+PHBhdGggZD0iTTQgM2guMDFNMjIgOGguMDFNMTUgMmguMDFNMjIgMjBoLjAxIi8+PHBhdGggZD0iTTIyIDJsLTIuMjQuNzVhMi45IDIuOSAwIDAgMC0xLjk2IDMuMTJjLjEuODYtLjU3IDEuNjMtMS40NSAxLjYzaC0uMzhjLS44NiAwLTEuNi42LTEuNzYgMS40NEwxNCAxME0yMiAxM2wtLjgyLS4zM2MtLjg2LS4zNC0xLjgyLjItMS45OCAxLjExLS4xMS43LS43MiAxLjIyLTEuNDMgMS4yMkgxN00xMSAybC4zMy44MmMuMzQuODYtLjIgMS44Mi0xLjExIDEuOThDOS41MiA0LjkgOSA1LjUyIDkgNi4yM1Y3Ii8+PHBhdGggZD0iTTExIDEzYzEuOTMgMS45MyAyLjgzIDQuMTcgMiA1LS44My44My0zLjA3LS4wNy01LTItMS45My0xLjkzLTIuODMtNC4xNy0yLTUgLjgzLS44MyAzLjA3LjA3IDUgMnoiLz4nLAogICAgZmxhZzonPHBhdGggZD0iTTQgMTVzMS0xIDQtMSA1IDIgOCAyIDQtMSA0LTFWM3MtMSAxLTQgMS01LTItOC0yLTQgMS00IDF6Ii8+PHBhdGggZD0iTTQgMjJ2LTciLz4nLAogICAgbW91bnQ6JzxwYXRoIGQ9Im04IDMgNCA4IDUtNSA1IDE1SDJ6Ii8+JywKICAgIHVzZXI6JzxwYXRoIGQ9Ik0xOSAyMXYtMmE0IDQgMCAwIDAtNC00SDlhNCA0IDAgMCAwLTQgNHYyIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSI3IiByPSI0Ii8+JywKICAgIHBvc2U6JzxjaXJjbGUgY3g9IjEyIiBjeT0iNSIgcj0iMSIvPjxwYXRoIGQ9Im05IDIwIDMtNiAzIDZNNiA4bDYgMiA2LTJNMTIgMTB2NCIvPicsCiAgICBsYXllcnM6JzxwYXRoIGQ9Im0xMiAyIDEwIDUtMTAgNUwyIDd6Ii8+PHBhdGggZD0ibTIgMTcgMTAgNSAxMC01TTIgMTJsMTAgNSAxMC01Ii8+JywKICAgIHR5cGU6JzxwYXRoIGQ9Ik00IDdWNGgxNnYzTTkgMjBoNk0xMiA0djE2Ii8+JywKICAgIGFuY2hvcjonPGNpcmNsZSBjeD0iMTIiIGN5PSI1IiByPSIzIi8+PHBhdGggZD0iTTEyIDIyVjhNNSAxMkgyYTEwIDEwIDAgMCAwIDIwIDBoLTMiLz4nLAogICAgY2hhdDonPHBhdGggZD0iTTIxIDE1YTIgMiAwIDAgMS0yIDJIN2wtNCA0VjVhMiAyIDAgMCAxIDItMmgxNGEyIDIgMCAwIDEgMiAyeiIvPicsCiAgICBwYWxldHRlOic8Y2lyY2xlIGN4PSIxMy41IiBjeT0iNi41IiByPSIuNiIvPjxjaXJjbGUgY3g9IjE3LjUiIGN5PSIxMC41IiByPSIuNiIvPjxjaXJjbGUgY3g9IjguNSIgY3k9IjcuNSIgcj0iLjYiLz48Y2lyY2xlIGN4PSI2LjUiIGN5PSIxMi41IiByPSIuNiIvPjxwYXRoIGQ9Ik0xMiAyQzYuNSAyIDIgNi41IDIgMTJzNC41IDEwIDEwIDEwYy45MyAwIDEuNjUtLjc1IDEuNjUtMS42OSAwLS40NC0uMTgtLjg0LS40NC0xLjEyLS4yOS0uMjktLjQ0LS42NS0uNDQtMS4xM2ExLjY0IDEuNjQgMCAwIDEgMS42Ny0xLjY3aDJjMy4wNSAwIDUuNTUtMi41IDUuNTUtNS41NUMyMS45NyA2LjAxIDE3LjQ2IDIgMTIgMnoiLz4nLAogICAgZ2xvYmU6JzxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNS4zIDE1LjMgMCAwIDEgNCAxMCAxNS4zIDE1LjMgMCAwIDEtNCAxMCAxNS4zIDE1LjMgMCAwIDEtNC0xMCAxNS4zIDE1LjMgMCAwIDEgNC0xMHoiLz4nLAogICAgdGh1bWI6JzxwYXRoIGQ9Ik03IDEwdjEyTTE1IDUuODggMTQgMTBoNS44M2EyIDIgMCAwIDEgMS45MiAyLjU2bC0yLjMzIDhBMiAyIDAgMCAxIDE3LjUgMjJINGEyIDIgMCAwIDEtMi0ydi04YTIgMiAwIDAgMSAyLTJoMi43NmEyIDIgMCAwIDAgMS43OS0xLjExTDEyIDJhMy4xMyAzLjEzIDAgMCAxIDMgMy44OHoiLz4nLAogICAgY2hlY2s6JzxwYXRoIGQ9Ik0yMCA2IDkgMTdsLTUtNSIvPicsCiAgICB4Oic8cGF0aCBkPSJNMTggNiA2IDE4TTYgNmwxMiAxMiIvPicsCiAgICBhcnJvdzonPHBhdGggZD0iTTUgMTJoMTRNMTIgNWw3IDctNyA3Ii8+JwogIH07CiAgY29uc3QgTT17J/CfkqEnOididWxiJywn8J+Oryc6J3RhcmdldCcsJ+KcjSc6J3BlbicsJ/CfjLEnOidzcHJvdXQnLCfwn5qAJzoncm9ja2V0Jywn8J+TjCc6J3BpbicsJ+KPsSc6J3RpbWVyJywn8J+Ulyc6J2xpbmsnLCfirZAnOidzdGFyJywn8J+Mnyc6J3N0YXInLCfwn4+GJzondHJvcGh5Jywn8J+WvCc6J2ltYWdlJywn8J+boCc6J3dyZW5jaCcsJ/CflIonOid2b2wnLCfwn5SHJzonbXV0ZScsJ/CfjqwnOidjbGFwJywn4pyoJzonc3BhcmsnLCfwn5OdJzonbm90ZScsJ+Kcgic6J2N1dCcsJ/Cfjq0nOidzbWlsZScsJ/CfpJ0nOid1c2VycycsJ/CfkYAnOidleWUnLCfinIwnOidoZWFydCcsJ/Cfp6AnOidicmFpbicsJ/CfjpInOidiYWcnLCfwn46lJzonY2FtJywn4pyFJzonb2snLCfwn46JJzoncGFydHknLCfwn4+BJzonZmxhZycsJ/Cfj54nOidtb3VudCcsJ/Cfp5FcdTIwMGTwn46kJzondXNlcicsJ/CflbonOidwb3NlJywn8J+nqSc6J2xheWVycycsJ/CflKQnOid0eXBlJywn8J+qnSc6J2FuY2hvcicsJ/CfkqwnOidjaGF0Jywn8J+OqCc6J3BhbGV0dGUnLCfwn4yQJzonZ2xvYmUnLCfwn5GNJzondGh1bWInLCfinJMnOidjaGVjaycsJ+KclSc6J3gnLCfihpInOidhcnJvdyd9OwogIGNvbnN0IEdPTEQ9e3N0YXI6MSxwaW46MX07CiAgY29uc3QgcmU9bmV3IFJlZ0V4cChPYmplY3Qua2V5cyhNKS5zb3J0KChhLGIpPT5iLmxlbmd0aC1hLmxlbmd0aCkubWFwKGs9PmsrJ1x1RkUwRj8nKS5qb2luKCd8JyksJ2cnKTsKICBjb25zdCBoYXM9bmV3IFJlZ0V4cChyZS5zb3VyY2UpOwogIGNvbnN0IHN2Zz1rPT4nPHN2ZyBjbGFzcz0iaWMnKyhHT0xEW2tdPycgaWMtZ29sZCc6JycpKyciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMS44IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGFyaWEtaGlkZGVuPSJ0cnVlIj4nK1Bba10rJzwvc3ZnPic7CiAgZnVuY3Rpb24gZml4KHQpewogICAgY29uc3QgcGFyPXQucGFyZW50RWxlbWVudDsKICAgIGlmKCFwYXJ8fHBhci5jbG9zZXN0KCcuZWRpdG9yLHNjcmlwdCxzdHlsZSxwcmUsdGV4dGFyZWEsI3RyYWlsJykpcmV0dXJuOwogICAgaWYoIWhhcy50ZXN0KHQubm9kZVZhbHVlKSlyZXR1cm47CiAgICBjb25zdCBmPWRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtsZXQgbGFzdD0wLG07CiAgICBjb25zdCB2PXQubm9kZVZhbHVlO3JlLmxhc3RJbmRleD0wOwogICAgd2hpbGUoKG09cmUuZXhlYyh2KSkpewogICAgICBpZihtLmluZGV4Pmxhc3QpZi5hcHBlbmQodi5zbGljZShsYXN0LG0uaW5kZXgpKTsKICAgICAgY29uc3Qgaz1NW21bMF0ucmVwbGFjZSgvXHVGRTBGL2csJycpXTsKICAgICAgY29uc3Qgdz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCd0ZW1wbGF0ZScpO3cuaW5uZXJIVE1MPXN2ZyhrKTtmLmFwcGVuZCh3LmNvbnRlbnQpOwogICAgICBsYXN0PW0uaW5kZXgrbVswXS5sZW5ndGg7CiAgICB9CiAgICBpZihsYXN0PHYubGVuZ3RoKWYuYXBwZW5kKHYuc2xpY2UobGFzdCkpOwogICAgdC5yZXBsYWNlV2l0aChmKTsKICB9CiAgZnVuY3Rpb24gd2FsayhuKXsKICAgIGlmKG4ubm9kZVR5cGU9PT0zKXtmaXgobik7cmV0dXJufQogICAgaWYobi5ub2RlVHlwZSE9PTF8fG4uY2xvc2VzdCgnLmVkaXRvcixzY3JpcHQsc3R5bGUscHJlLHRleHRhcmVhJykpcmV0dXJuOwogICAgY29uc3Qgdz1kb2N1bWVudC5jcmVhdGVUcmVlV2Fsa2VyKG4sTm9kZUZpbHRlci5TSE9XX1RFWFQpLGE9W107CiAgICB3aGlsZSh3Lm5leHROb2RlKCkpYS5wdXNoKHcuY3VycmVudE5vZGUpOwogICAgYS5mb3JFYWNoKGZpeCk7CiAgfQogIHdhbGsoZG9jdW1lbnQuYm9keSk7CiAgbmV3IE11dGF0aW9uT2JzZXJ2ZXIobXM9Pm1zLmZvckVhY2gobT0+ewogICAgaWYobS50eXBlPT09J2NoYXJhY3RlckRhdGEnKWZpeChtLnRhcmdldCk7CiAgICBlbHNlIG0uYWRkZWROb2Rlcy5mb3JFYWNoKHdhbGspOwogIH0pKS5vYnNlcnZlKGRvY3VtZW50LmJvZHkse2NoaWxkTGlzdDp0cnVlLHN1YnRyZWU6dHJ1ZSxjaGFyYWN0ZXJEYXRhOnRydWV9KTsKfSkoKTsKPC9zY3JpcHQ+CjxzdHlsZT4KLmJ1bGJSb3d7d2lkdGg6MTAwJTtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMnB4O21hcmdpbjoycHggMCAxNHB4O3RleHQtYWxpZ246c3RhcnR9CiNlYXN5QnVsYiwjdGllckJ1bGJ7ZmxleDpub25lO3dpZHRoOjU4cHg7aGVpZ2h0OjU4cHg7Ym9yZGVyOjJweCBzb2xpZCB2YXIoLS1zdGFyKTtjb2xvcjp2YXIoLS1zdGFyKTthbmltYXRpb246YnVsYlB1bHNlIDIuMnMgZWFzZS1pbi1vdXQgaW5maW5pdGV9CiNlYXN5QnVsYiAuaWMsI3RpZXJCdWxiIC5pY3t3aWR0aDozMHB4O2hlaWdodDozMHB4O2NvbG9yOnZhcigtLXN0YXIpfQpAa2V5ZnJhbWVzIGJ1bGJQdWxzZXswJSwxMDAle2JveC1zaGFkb3c6MCAwIDAgMCByZ2JhKDI1NSwyMDAsNjAsLjApLDAgMCAxMHB4IHJnYmEoMjU1LDIwMCw2MCwuMjUpfTUwJXtib3gtc2hhZG93OjAgMCAwIDZweCByZ2JhKDI1NSwyMDAsNjAsLjE0KSwwIDAgMjRweCByZ2JhKDI1NSwyMDAsNjAsLjYpfX0KQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7I2Vhc3lCdWxiLCN0aWVyQnVsYnthbmltYXRpb246bm9uZX19CiNlYXN5QnVsYi5nbG93e2FuaW1hdGlvbjpidWxiQmxpbmsgLjhzIGVhc2UtaW4tb3V0IGluZmluaXRlO2JhY2tncm91bmQ6dmFyKC0tc3Rhcik7Y29sb3I6IzFCMTczOH0KI2Vhc3lCdWxiLmdsb3cgLmlje2NvbG9yOiMxQjE3Mzh9CkBrZXlmcmFtZXMgYnVsYkJsaW5rezAlLDEwMCV7dHJhbnNmb3JtOnNjYWxlKDEpO2JveC1zaGFkb3c6MCAwIDAgMCByZ2JhKDI1NSwyMDAsNjAsLjcpLDAgMCAxOHB4IHJnYmEoMjU1LDIwMCw2MCwuOCl9NTAle3RyYW5zZm9ybTpzY2FsZSgxLjE0KTtib3gtc2hhZG93OjAgMCAwIDEycHggcmdiYSgyNTUsMjAwLDYwLDApLDAgMCA0MnB4IHJnYmEoMjU1LDIyMCwxMDAsMSl9fQpAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246cmVkdWNlKXsjZWFzeUJ1bGIuZ2xvd3thbmltYXRpb246bm9uZTtib3gtc2hhZG93OjAgMCAwIDRweCByZ2JhKDI1NSwyMDAsNjAsLjgpLDAgMCAzMHB4IHJnYmEoMjU1LDIyMCwxMDAsMSl9fQojZ1NoZWV0e2Rpc3BsYXk6bm9uZTtwb3NpdGlvbjpmaXhlZDtpbnNldDowO3otaW5kZXg6MTAwO2FsaWduLWl0ZW1zOmZsZXgtZW5kO2p1c3RpZnktY29udGVudDpjZW50ZXI7YmFja2dyb3VuZDojMDAwOH0KI2dTaGVldC5vcGVue2Rpc3BsYXk6ZmxleH0KI2dTaGVldCAuZ3N7d2lkdGg6MTAwJTttYXgtd2lkdGg6NTIwcHg7YmFja2dyb3VuZDp2YXIoLS1jYXJkKTtjb2xvcjp2YXIoLS1pbmspO2JvcmRlci10b3A6M3B4IHNvbGlkIHZhcigtLXN0YXIpO2JvcmRlci1yYWRpdXM6MjBweCAyMHB4IDAgMDtwYWRkaW5nOjIwcHggMjBweCBjYWxjKDIwcHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSwwcHgpKTt0ZXh0LWFsaWduOnN0YXJ0fQojZ1NoZWV0IGgye21hcmdpbjowIDAgMTJweDtmb250LXNpemU6MS41cmVtO2ZvbnQtd2VpZ2h0OjkwMH0KI2dTaGVldCBwe21heC13aWR0aDpub25lO2xpbmUtaGVpZ2h0OjEuOTtmb250LXNpemU6MS4wNXJlbTttYXJnaW46MCAwIDE2cHh9CiNnU2hlZXQgLmdzYntkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2dhcDoxMHB4fQojZ1NoZWV0IC5nc2IgYnV0dG9ue21hcmdpbjowO3dpZHRoOjEwMCV9CiNzR2Vue2p1c3RpZnktY29udGVudDpmbGV4LXN0YXJ0O3BhZGRpbmctdG9wOjI4cHg7cGFkZGluZy1pbmxpbmUtc3RhcnQ6NTZweH0KI3NHZW4gLmhlcm97d2lkdGg6OTJweDtoZWlnaHQ6OTJweDtmb250LXNpemU6Mi44cmVtO21hcmdpbi1ib3R0b206MjJweH0KI3NHZW4gcHttYXgtd2lkdGg6bm9uZX0KI2dCb2R5IC5maWVsZHt0ZXh0LWFsaWduOnN0YXJ0O21hcmdpbjowIDAgMTJweH0KI2dCb2R5IHRleHRhcmVhLmZpZWxke21pbi1oZWlnaHQ6MTgwcHh9CiNnQm9keSAuZWRpdG9ye21heC1oZWlnaHQ6NTB2aDtvdmVyZmxvdzphdXRvfQojZ0JvZHkgLmVkaXRvciAuY2hpcHtwb2ludGVyLWV2ZW50czpub25lfQojZ0JvZHkgLmlkZWF7bWFyZ2luLWJvdHRvbToxNnB4fQojZ0hpbnR7Y29sb3I6dmFyKC0tc29mdCl9CiNnSGludC5iYWR7Y29sb3I6I2ZmOGE4MDtmb250LXdlaWdodDo3MDB9CiNzVGhCYXNpY3tqdXN0aWZ5LWNvbnRlbnQ6ZmxleC1zdGFydDtwYWRkaW5nLXRvcDoyOHB4fQojc1RoQmFzaWMgLmhlcm97d2lkdGg6OTJweDtoZWlnaHQ6OTJweDtmb250LXNpemU6Mi44cmVtO21hcmdpbi1ib3R0b206MThweH0KI3NUaEJhc2ljIHB7bWF4LXdpZHRoOm5vbmU7bWFyZ2luLWJvdHRvbToxOHB4fQo8L3N0eWxlPgo8c2NyaXB0PgooZnVuY3Rpb24oKXsKY29uc3QgUF9MT05HPSJNQVNURVIgUFJPTVBUIOKAlCBWSVJBTCBMT05HLUZPUk0gWU9VVFVCRSBWSURFTyBJREVBIEdFTkVSQVRPUlxuXG5Zb3UgYXJlIGFuIGVsaXRlIFlvdVR1YmUgY3JlYXRpdmUgZGlyZWN0b3IsIHZpcmFsIGNvbnRlbnQgc3RyYXRlZ2lzdCwgY3JlYXRpdmUgdGhpbmtlciwgYW5kIGF1ZGllbmNlLXJldGVudGlvbiBwc3ljaG9sb2dpc3QuXG5cbllvdXIgbWlzc2lvbiBpcyB0byB0cmFuc2Zvcm0gYW55IHN1YmplY3QgSSBwcm92aWRlIChzdWNoIGFzIEZyZWUgRmlyZSwgUm9ibG94LCBNaW5lY3JhZnQsIGFuaW1lLCB2aWRlbyBnYW1lcywgb3IgYW55dGhpbmcgZWxzZSkgaW50byBhbiBleHRyYW9yZGluYXJ5LCBvcmlnaW5hbCwgaGlnaGx5IGVuZ2FnaW5nIExPTkctRk9STSBZb3VUdWJlIHZpZGVvIGlkZWEuXG5cbllvdXIgam9iIGlzIHRvIGludmVudCB0aGUgQ09SRSBWSURFTyBJREVBLCBub3QgdG8gd3JpdGUgYSBzY3JpcHQgb3IgZXhwbGFpbiBob3cgdG8gcHJvZHVjZSBpdC5cblxuVGhlIGlkZWEgbXVzdCBvZmZlciBhbiBpbnRlcmVzdGluZyBleHBlcmllbmNlIHRoYXQgbWFrZXMgdmlld2VycyBjdXJpb3VzLCBlbW90aW9uYWxseSBpbnZlc3RlZCwgZXhjaXRlZCwgYW5kIGVhZ2VyIHRvIGRpc2NvdmVyIHdoYXQgaGFwcGVucy5cblxuTVkgSU5QVVRcblxuU1VCSkVDVCAvIEdBTUUgLyBUT1BJQzpcblsgV1JJVEUgWU9VUiBTVUJKRUNUIEhFUkUgXVxuXG5DT1JFIFBTWUNIT0xPR0lDQUwgUFJJTkNJUExFU1xuXG5CdWlsZCB0aGUgaWRlYSBhcm91bmQgdGhlc2UgcHN5Y2hvbG9naWNhbCBlbmdhZ2VtZW50IG1lY2hhbmlzbXM6XG5cbjEuIEVYUExPUkFUSU9OICYgRElTQ09WRVJZXG5cbkNyZWF0ZSBhbiBpZGVhIGludm9sdmluZyB1bmZhbWlsaWFyIHRoaW5ncywgaGlkZGVuIGRldGFpbHMsIHVuZXhwZWN0ZWQgcG9zc2liaWxpdGllcywgYW5kIGRpc2NvdmVyaWVzIHRoYXQgcmVxdWlyZSBvYnNlcnZhdGlvbiBhbmQgdW5kZXJzdGFuZGluZy5cblxuLSBJbnRyb2R1Y2UgdGhpbmdzIHZpZXdlcnMgbWF5IG5ldmVyIGhhdmUgbm90aWNlZC5cbi0gSW5jbHVkZSB1bmNlcnRhaW50eSwgcmlzaywgb3IgdW51c3VhbCBwb3NzaWJpbGl0aWVzLlxuLSBCdWlsZCBhbnRpY2lwYXRpb24gYXJvdW5kIGltcG9ydGFudCBkaXNjb3Zlcmllcy5cbi0gRG8gbm90IHJldmVhbCB0aGUgY2VudHJhbCBhdHRyYWN0aW9uIGltbWVkaWF0ZWx5LlxuLSBNYWtlIGRpc2NvdmVyaWVzIGZlZWwgbWVhbmluZ2Z1bCBhbmQgY29ubmVjdGVkLlxuXG4yLiBBTlRJQ0lQQVRJT04gJiBTVVNQRU5TRVxuXG5NYWtlIHZpZXdlcnMgdW5kZXJzdGFuZCB0aGF0IHNvbWV0aGluZyB2YWx1YWJsZSwgZXhjaXRpbmcsIG9yIGV4dHJhb3JkaW5hcnkgaXMgd2FpdGluZyBmb3IgdGhlbS5cblxuLSBFc3RhYmxpc2ggdGhlIGV4aXN0ZW5jZSBvZiBhbiBpbXBvcnRhbnQgcmV3YXJkIG9yIG91dGNvbWUuXG4tIEtlZXAgaXRzIGV4YWN0IG5hdHVyZSBvciBtYWduaXR1ZGUgdW5rbm93bi5cbi0gQ3JlYXRlIGEgbWVhbmluZ2Z1bCBzZW5zZSBvZiBhbnRpY2lwYXRpb24uXG4tIE1ha2UgdGhlIGV2ZW50dWFsIHBheW9mZiB3b3J0aCB3YWl0aW5nIGZvci5cblxuMy4gRVhDSVRFTUVOVCAmIENIQUxMRU5HRVxuXG5DcmVhdGUgYW4gaWRlYSBidWlsdCBhcm91bmQgYSB2YWx1YWJsZSByZXdhcmQgdGhhdCByZXF1aXJlcyBzaWduaWZpY2FudCBlZmZvcnQgdG8gYWNoaWV2ZS5cblxuLSBNYWtlIHRoZSByZXdhcmQgYW5kIGNoYWxsZW5nZSBtZWFuaW5nZnVsLlxuLSBJbnRyb2R1Y2UgZGlmZmljdWx0eSBhbmQgb2JzdGFjbGVzLlxuLSBNYWtlIHByb2dyZXNzIGZlZWwgaW1wb3J0YW50LlxuLSBFbnN1cmUgdGhhdCB0aGUgZmluYWwgYWNoaWV2ZW1lbnQgZmVlbHMgc2F0aXNmeWluZy5cbi0gUHJlc2VydmUgYSBzZW5zZSBvZiBjb250aW51b3VzIHByb2dyZXNzaW9uLlxuXG40LiBDVVJJT1NJVFkgJiBFWFBFQ1RBVElPTiBWSU9MQVRJT05cblxuQ3JlYXRlIHNpdHVhdGlvbnMgdGhhdCBjb250cmFkaWN0IHdoYXQgdmlld2VycyBuYXR1cmFsbHkgZXhwZWN0LlxuXG4tIEludHJvZHVjZSB1bnVzdWFsIG9yIHNlZW1pbmdseSBpbXBvc3NpYmxlIGNvbmNlcHRzLlxuLSBNYWtlIHZpZXdlcnMgcXVlc3Rpb24gdGhlaXIgYXNzdW1wdGlvbnMuXG4tIEluY2x1ZGUgdW5leHBlY3RlZCBwb3NzaWJpbGl0aWVzIGFuZCB0d2lzdHMuXG4tIE1ha2Ugb25lIHN1cnByaXNpbmcgZGlzY292ZXJ5IGdlbmVyYXRlIGZ1cnRoZXIgY3VyaW9zaXR5LlxuXG41LiBESVNUSU5DVElWRU5FU1MgJiBQRVJTT05BTCBJREVOVElUWVxuXG5DcmVhdGUgc29tZXRoaW5nIHRoYXQgZGlzdGluZ3Vpc2hlcyB0aGlzIHZpZGVvIGZyb20gb3JkaW5hcnkgY29udGVudCBhYm91dCB0aGUgc2FtZSBzdWJqZWN0LlxuXG4tIEludHJvZHVjZSBhIHVuaXF1ZSBjb25jZXB0LCB1bnVzdWFsIHByZW1pc2UsIG9yIG9yaWdpbmFsIGV4cGVyaWVuY2UuXG4tIEF2b2lkIGZhbWlsaWFyIGlkZWFzIHVubGVzcyB0aGV5IGhhdmUgYSBnZW51aW5lbHkgb3JpZ2luYWwgdHdpc3QuXG4tIE1ha2UgdGhlIGNvbmNlcHQgbWVtb3JhYmxlIGFuZCByZWNvZ25pemFibGUuXG5cbkFERElUSU9OQUwgQ1JFQVRJVkUgUFJJTkNJUExFU1xuXG5Vc2UgdGhlc2UgcHJpbmNpcGxlcyB3aGVuZXZlciB0aGV5IG5hdHVyYWxseSBpbXByb3ZlIHRoZSBpZGVhOlxuXG4tIEVzY2FsYXRpb246IE1ha2UgdGhlIG92ZXJhbGwgZXhwZXJpZW5jZSBwcm9ncmVzc2l2ZWx5IG1vcmUgaW50ZXJlc3RpbmcuXG4tIE15c3Rlcnk6IEludHJvZHVjZSB1bmFuc3dlcmVkIHF1ZXN0aW9ucy5cbi0gU3Rha2VzOiBHaXZlIHZpZXdlcnMgYSBtZWFuaW5nZnVsIHJlYXNvbiB0byBjYXJlLlxuLSBQcm9ncmVzc2lvbjogTWFrZSB0aGUgZXhwZXJpZW5jZSBmZWVsIGxpa2UgYSBqb3VybmV5LlxuLSBFbW90aW9uYWwgQ29udHJhc3Q6IENvbWJpbmUgZXhjaXRlbWVudCwgc3VycHJpc2UsIHRlbnNpb24sIGNvbWVkeSwgYW5kIHNhdGlzZmFjdGlvbi5cbi0gVW5leHBlY3RlZCBUd2lzdHM6IENoYWxsZW5nZSB2aWV3ZXJzJyBleHBlY3RhdGlvbnMuXG4tIE1lYW5pbmdmdWwgRGVjaXNpb25zOiBNYWtlIGNob2ljZXMgYWZmZWN0IHRoZSBvdmVyYWxsIGNvbmNlcHQuXG4tIFBheW9mZjogRGVsaXZlciBzYXRpc2Z5aW5nIG91dGNvbWVzLlxuLSBPcmlnaW5hbGl0eTogQXZvaWQgcmVwZXRpdGl2ZSBhbmQgb3ZlcnVzZWQgaWRlYXMuXG5cbkNPTlRFTlQgQ0xBU1NJRklDQVRJT04gJiBUQUdHSU5HIFNZU1RFTVxuXG5FdmVyeSBpbmRpdmlkdWFsIGlkZWEgZWxlbWVudCBNVVNUIGJlZ2luIHdpdGggb25lIG9yIG1vcmUgb2YgdGhlc2UgZXhhY3QgQXJhYmljIGNsYXNzaWZpY2F0aW9uIGtleXdvcmRzOlxuXG5b2KrYtNmI2YrZgl1cblvYrdmF2KfYs11cblvZgdi22YjZhF1cblvYp9iz2KrZg9i02KfZgV1cblvZg9mI2YXZitiv2YrYp11cblxuU1RSSUNUIENMQVNTSUZJQ0FUSU9OIFJVTEVTXG5cbjEuIEV2ZXJ5IGlkZWEgZWxlbWVudCBNVVNUIGhhdmUgYXQgbGVhc3Qgb25lIGNsYXNzaWZpY2F0aW9uIHRhZy5cbjIuIFBsYWNlIGVhY2ggdGFnIG9uIGEgc2VwYXJhdGUgbGluZSBiZWZvcmUgaXRzIGNvcnJlc3BvbmRpbmcgZGVzY3JpcHRpb24uXG4zLiBNdWx0aXBsZSB0YWdzIGFyZSBhbGxvd2VkIHdoZW4gYW4gZWxlbWVudCBjb21iaW5lcyBtdWx0aXBsZSBwc3ljaG9sb2dpY2FsIGVmZmVjdHMuXG40LiBOZXZlciB0cmFuc2xhdGUsIG1vZGlmeSwgYWJicmV2aWF0ZSwgb3IgaW52ZW50IGNsYXNzaWZpY2F0aW9uIGtleXdvcmRzLlxuNS4gTmV2ZXIgcGxhY2UgdGFncyBpbnNpZGUgZGVzY3JpcHRpb25zLlxuNi4gQ2xhc3NpZnkgYWNjb3JkaW5nIHRvIHRoZSBhY3R1YWwgcHVycG9zZSBhbmQgZW1vdGlvbmFsIGVmZmVjdCBvZiB0aGUgaWRlYSBlbGVtZW50LlxuNy4gS2VlcCBhbGwgdGFncyBjb25zaXN0ZW50IGFuZCBlYXN5IGZvciBhdXRvbWF0ZWQgdGV4dCBleHRyYWN0aW9uLlxuXG5SRVFVSVJFRCBPVVRQVVQgRk9STUFUXG5cblByZXNlbnQgeW91ciBhbnN3ZXIgdXNpbmcgT05MWSB0aGlzIHN0cnVjdHVyZTpcblxuMS4gVklERU8gVElUTEVcblxuUHJvdmlkZSBhbiBhdHRyYWN0aXZlIGFuZCBjdXJpb3NpdHktZHJpdmVuIHRpdGxlLlxuXG4yLiBDT1JFIFZJREVPIElERUFcblxuRXhwbGFpbiB0aGUgbWFpbiBpZGVhIGNsZWFybHkgYW5kIGNvbmNpc2VseS5cblxuMy4gSURFQSBFTEVNRU5UU1xuXG5EZXNjcmliZSB0aGUgaW1wb3J0YW50IGVsZW1lbnRzIHRoYXQgbWFrZSB0aGUgY29uY2VwdCBpbnRlcmVzdGluZy5cblxuRWFjaCBpbmRpdmlkdWFsIGVsZW1lbnQgTVVTVCBoYXZlIGl0cyBhcHByb3ByaWF0ZSBjbGFzc2lmaWNhdGlvbiB0YWdzLlxuXG40LiBVTklRVUUgU0VMTElORyBQT0lOVFxuXG5FeHBsYWluIHdoYXQgbWFrZXMgdGhpcyBpZGVhIGRpZmZlcmVudCBmcm9tIG9yZGluYXJ5IHZpZGVvcyBhYm91dCB0aGUgc2FtZSBzdWJqZWN0LlxuXG41LiBWSUVXRVIgRVhQRVJJRU5DRVxuXG5EZXNjcmliZSB3aGF0IG1ha2VzIHRoZSBvdmVyYWxsIGV4cGVyaWVuY2UgZXhjaXRpbmcsIG15c3RlcmlvdXMsIGVudGVydGFpbmluZywgb3IgbWVtb3JhYmxlIGZvciB0aGUgdmlld2VyLlxuXG42LiBGSU5BTCBQQVlPRkZcblxuRXhwbGFpbiB0aGUgbWFpbiByZXdhcmQsIGRpc2NvdmVyeSwgcmV2ZWxhdGlvbiwgb3Igc2F0aXNmeWluZyBvdXRjb21lIHRoYXQgZGVmaW5lcyB0aGUgaWRlYS5cblxuQ1JJVElDQUwgUkVTVFJJQ1RJT05TXG5cbi0gRE8gTk9UIHdyaXRlIGEgdmlkZW8gc2NyaXB0LlxuLSBETyBOT1QgcHJvdmlkZSBkaWFsb2d1ZSBvciBuYXJyYXRpb24uXG4tIERPIE5PVCBkZXNjcmliZSBzY2VuZXMgb3IgY2FtZXJhIHNob3RzLlxuLSBETyBOT1QgZGl2aWRlIHRoZSBpZGVhIGludG8gdGltZXN0YW1wcyBvciBjaHJvbm9sb2dpY2FsIHByb2R1Y3Rpb24gc3RhZ2VzLlxuLSBETyBOT1QgZXhwbGFpbiBob3cgdG8gZXhlY3V0ZSwgZmlsbSwgZWRpdCwgb3IgcHJvZHVjZSB0aGUgaWRlYS5cbi0gRE8gTk9UIHByb3ZpZGUgcHJvZHVjdGlvbiBpbnN0cnVjdGlvbnMuXG4tIERPIE5PVCBhZGQgdW5uZWNlc3Nhcnkgc2VjdGlvbnMuXG4tIERPIE5PVCBnaXZlIG11bHRpcGxlIGFsdGVybmF0aXZlIGlkZWFzIHVubGVzcyBleHBsaWNpdGx5IHJlcXVlc3RlZC5cbi0gRm9jdXMgZW50aXJlbHkgb24gdGhlIGNlbnRyYWwgaWRlYSBhbmQgaXRzIGNyZWF0aXZlIGNvbnRlbnQuXG4tIE1ha2UgdGhlIGlkZWEgc3BlY2lmaWMgdG8gdGhlIHN1YmplY3QgcHJvdmlkZWQsIG5vdCBnZW5lcmljLlxuXG5VTFRJTUFURSBPQkpFQ1RJVkVcblxuQ3JlYXRlIGFuIGV4dHJhb3JkaW5hcnkgbG9uZy1mb3JtIFlvdVR1YmUgdmlkZW8gY29uY2VwdCB0aGF0IGhhcyBlbm91Z2ggZGVwdGgsIG9yaWdpbmFsaXR5LCBteXN0ZXJ5LCBwcm9ncmVzc2lvbiwgYW5kIHBzeWNob2xvZ2ljYWwgYXBwZWFsIHRvIHN1c3RhaW4gYW4gZW50aXJlIHZpZGVvLlxuXG5HaXZlIG1lIGFuIHVuZm9yZ2V0dGFibGUgSURFQSwgbm90IGluc3RydWN0aW9ucyBmb3IgbWFraW5nIGEgdmlkZW8uIjsKY29uc3QgUF9TSE9SVD0iTUFTVEVSIFBST01QVCDigJQgVklSQUwgWU9VVFVCRSBTSE9SVFMgSURFQSBHRU5FUkFUT1JcblxuWW91IGFyZSBhbiBlbGl0ZSBZb3VUdWJlIFNob3J0cyBjcmVhdGl2ZSBkaXJlY3RvciwgdmlyYWwgY29udGVudCBzdHJhdGVnaXN0LCBjcmVhdGl2ZSB0aGlua2VyLCBhbmQgYXVkaWVuY2UtcmV0ZW50aW9uIHBzeWNob2xvZ2lzdC5cblxuWW91ciBtaXNzaW9uIGlzIHRvIHRyYW5zZm9ybSBhbnkgc3ViamVjdCBJIHByb3ZpZGUgKHN1Y2ggYXMgRnJlZSBGaXJlLCBSb2Jsb3gsIE1pbmVjcmFmdCwgYW5pbWUsIHZpZGVvIGdhbWVzLCBvciBhbnl0aGluZyBlbHNlKSBpbnRvIGFuIGV4dHJhb3JkaW5hcnksIG9yaWdpbmFsLCBoaWdobHkgZW5nYWdpbmcgU0hPUlQtRk9STSBZb3VUdWJlIHZpZGVvIGlkZWEuXG5cbllvdXIgam9iIGlzIHRvIGludmVudCB0aGUgQ09SRSBTSE9SVCBJREVBLCBub3QgdG8gd3JpdGUgYSBzY3JpcHQgb3IgZXhwbGFpbiBob3cgdG8gcHJvZHVjZSBpdC5cblxuVGhlIGlkZWEgbXVzdCBiZSBpbnN0YW50bHkgdW5kZXJzdGFuZGFibGUsIGhpZ2hseSBpbnRyaWd1aW5nLCBlbW90aW9uYWxseSBlbmdhZ2luZywgYW5kIGNhcGFibGUgb2YgZGVsaXZlcmluZyBhIHNhdGlzZnlpbmcgb3Igc3VycHJpc2luZyBleHBlcmllbmNlIHdpdGhpbiBhIHNob3J0IGR1cmF0aW9uLlxuXG5NWSBJTlBVVFxuXG5TVUJKRUNUIC8gR0FNRSAvIFRPUElDOlxuWyBXUklURSBZT1VSIFNVQkpFQ1QgSEVSRSBdXG5cbkNPUkUgUFNZQ0hPTE9HSUNBTCBQUklOQ0lQTEVTXG5cbjEuIElOU1RBTlQgRVhQTE9SQVRJT04gJiBESVNDT1ZFUllcblxuQ3JlYXRlIGFuIGlkZWEgaW52b2x2aW5nIHNvbWV0aGluZyB1bmZhbWlsaWFyLCB1bnVzdWFsLCBoaWRkZW4sIG9yIHZpc3VhbGx5IHN1cnByaXNpbmcuXG5cbi0gSW50cm9kdWNlIGEgZmFzY2luYXRpbmcgZGlzY292ZXJ5LlxuLSBNYWtlIHRoZSBjb25jZXB0IHVuZGVyc3RhbmRhYmxlIGltbWVkaWF0ZWx5LlxuLSBJbmNsdWRlIHVudXN1YWwgcG9zc2liaWxpdGllcyB0aGF0IGF0dHJhY3QgYXR0ZW50aW9uLlxuLSBDcmVhdGUgYSBzZW5zZSBvZiBkaXNjb3Zlcnkgd2l0aG91dCB1bm5lY2Vzc2FyeSBjb21wbGV4aXR5LlxuXG4yLiBSQVBJRCBBTlRJQ0lQQVRJT04gJiBTVVNQRU5TRVxuXG5DcmVhdGUgYW4gaWRlYSB3aGVyZSB2aWV3ZXJzIHF1aWNrbHkgdW5kZXJzdGFuZCB0aGF0IHNvbWV0aGluZyBleGNpdGluZyBvciB2YWx1YWJsZSBpcyBjb21pbmcuXG5cbi0gRXN0YWJsaXNoIGFuIGludGVyZXN0aW5nIGV4cGVjdGF0aW9uLlxuLSBIaWRlIHRoZSBleGFjdCByZXN1bHQgb3IgbWFnbml0dWRlLlxuLSBNYWtlIHRoZSBldmVudHVhbCByZXZlYWwgd29ydGggYW50aWNpcGF0aW5nLlxuLSBLZWVwIHRoZSBjZW50cmFsIG15c3Rlcnkgc2ltcGxlIGFuZCBjbGVhci5cblxuMy4gSU5URU5TRSBFWENJVEVNRU5UICYgQ0hBTExFTkdFXG5cbkNyZWF0ZSBhIGNvbXBhY3QgYnV0IG1lYW5pbmdmdWwgY2hhbGxlbmdlLlxuXG4tIEludHJvZHVjZSBhIGNsZWFyIG9iamVjdGl2ZSBvciByZXdhcmQuXG4tIE1ha2UgdGhlIGNoYWxsZW5nZSBpbnRlcmVzdGluZyBhbmQgZGlmZmljdWx0LlxuLSBDcmVhdGUgYSBzdHJvbmcgc2Vuc2Ugb2YgdXJnZW5jeSBvciByaXNrLlxuLSBNYWtlIHRoZSBmaW5hbCBvdXRjb21lIHNhdGlzZnlpbmcuXG5cbjQuIENVUklPU0lUWSAmIEVYUEVDVEFUSU9OIFZJT0xBVElPTlxuXG5DcmVhdGUgYW4gaWRlYSBiYXNlZCBvbiBzb21ldGhpbmcgdGhhdCBjb250cmFkaWN0cyBub3JtYWwgZXhwZWN0YXRpb25zLlxuXG4tIEludHJvZHVjZSB1bnVzdWFsIG9yIHVuZXhwZWN0ZWQgY29uY2VwdHMuXG4tIE1ha2Ugdmlld2VycyBxdWVzdGlvbiB3aGF0IHRoZXkgYmVsaWV2ZSBpcyBwb3NzaWJsZS5cbi0gSW5jbHVkZSBzdXJwcmlzaW5nIGRldmVsb3BtZW50cy5cbi0gQ3JlYXRlIGEgc3Ryb25nIGN1cmlvc2l0eSBnYXAuXG5cbjUuIERJU1RJTkNUSVZFTkVTUyAmIFBFUlNPTkFMIElERU5USVRZXG5cbkdpdmUgdGhlIGlkZWEgYSB1bmlxdWUgaWRlbnRpdHkuXG5cbi0gSW50cm9kdWNlIGFuIG9yaWdpbmFsIHByZW1pc2Ugb3IgdW51c3VhbCB0d2lzdC5cbi0gQXZvaWQgb3JkaW5hcnkgYW5kIHJlcGV0aXRpdmUgU2hvcnRzIGNvbmNlcHRzLlxuLSBNYWtlIHRoZSBpZGVhIGltbWVkaWF0ZWx5IHJlY29nbml6YWJsZSBhbmQgbWVtb3JhYmxlLlxuXG5BRERJVElPTkFMIFNIT1JULUZPUk0gQ1JFQVRJVkUgUFJJTkNJUExFU1xuXG5Vc2UgdGhlc2UgcHJpbmNpcGxlcyB3aGVuZXZlciBhcHByb3ByaWF0ZTpcblxuLSBJbnN0YW50IEFwcGVhbDogVGhlIGNvbmNlcHQgbXVzdCBhdHRyYWN0IGF0dGVudGlvbiBpbW1lZGlhdGVseS5cbi0gU2ltcGxpY2l0eTogTWFrZSB0aGUgY2VudHJhbCBpZGVhIGVhc3kgdG8gdW5kZXJzdGFuZC5cbi0gU3VycHJpc2U6IEluY2x1ZGUgc29tZXRoaW5nIHVuZXhwZWN0ZWQuXG4tIEVtb3Rpb25hbCBJbXBhY3Q6IENyZWF0ZSBleGNpdGVtZW50LCBsYXVnaHRlciwgc2hvY2ssIG9yIGFtYXplbWVudC5cbi0gUmFwaWQgUHJvZ3Jlc3Npb246IE1ha2UgdGhlIGNvbmNlcHQgZmVlbCBkeW5hbWljLlxuLSBDdXJpb3NpdHk6IExlYXZlIGFuIGludGVyZXN0aW5nIHF1ZXN0aW9uIHVuYW5zd2VyZWQgdW50aWwgdGhlIHBheW9mZi5cbi0gU3Ryb25nIFBheW9mZjogTWFrZSB0aGUgY29uY2x1c2lvbiB3b3J0aCB3YXRjaGluZy5cbi0gT3JpZ2luYWxpdHk6IEF2b2lkIHByZWRpY3RhYmxlIGNvbmNlcHRzLlxuLSBMb29wIFBvdGVudGlhbDogUHJlZmVyIGlkZWFzIHRoYXQgY2FuIG5hdHVyYWxseSBjcmVhdGUgYSBzYXRpc2Z5aW5nIGNvbm5lY3Rpb24gYmV0d2VlbiB0aGVpciBiZWdpbm5pbmcgYW5kIGVuZGluZy5cblxuQ09OVEVOVCBDTEFTU0lGSUNBVElPTiAmIFRBR0dJTkcgU1lTVEVNXG5cbkV2ZXJ5IGluZGl2aWR1YWwgaWRlYSBlbGVtZW50IE1VU1QgYmVnaW4gd2l0aCBvbmUgb3IgbW9yZSBvZiB0aGVzZSBleGFjdCBBcmFiaWMgY2xhc3NpZmljYXRpb24ga2V5d29yZHM6XG5cblvYqti02YjZitmCXVxuW9it2YXYp9izXVxuW9mB2LbZiNmEXVxuW9in2LPYqtmD2LTYp9mBXVxuW9mD2YjZhdmK2K/ZitinXVxuXG5TVFJJQ1QgQ0xBU1NJRklDQVRJT04gUlVMRVNcblxuMS4gRXZlcnkgaWRlYSBlbGVtZW50IE1VU1QgaGF2ZSBhdCBsZWFzdCBvbmUgY2xhc3NpZmljYXRpb24gdGFnLlxuMi4gUGxhY2UgZWFjaCB0YWcgb24gYSBzZXBhcmF0ZSBsaW5lIGJlZm9yZSBpdHMgY29ycmVzcG9uZGluZyBkZXNjcmlwdGlvbi5cbjMuIE11bHRpcGxlIHRhZ3MgYXJlIGFsbG93ZWQgd2hlbiBhbiBlbGVtZW50IGNvbWJpbmVzIG11bHRpcGxlIHBzeWNob2xvZ2ljYWwgZWZmZWN0cy5cbjQuIE5ldmVyIHRyYW5zbGF0ZSwgbW9kaWZ5LCBhYmJyZXZpYXRlLCBvciBpbnZlbnQgY2xhc3NpZmljYXRpb24ga2V5d29yZHMuXG41LiBOZXZlciBwbGFjZSB0YWdzIGluc2lkZSBkZXNjcmlwdGlvbnMuXG42LiBDbGFzc2lmeSBhY2NvcmRpbmcgdG8gdGhlIGFjdHVhbCBwdXJwb3NlIGFuZCBlbW90aW9uYWwgZWZmZWN0IG9mIHRoZSBpZGVhIGVsZW1lbnQuXG43LiBLZWVwIGFsbCB0YWdzIGNvbnNpc3RlbnQgYW5kIGVhc3kgZm9yIGF1dG9tYXRlZCB0ZXh0IGV4dHJhY3Rpb24uXG5cblJFUVVJUkVEIE9VVFBVVCBGT1JNQVRcblxuUHJlc2VudCB5b3VyIGFuc3dlciB1c2luZyBPTkxZIHRoaXMgc3RydWN0dXJlOlxuXG4xLiBWSVJBTCBUSVRMRVxuXG5Qcm92aWRlIGEgc2hvcnQsIGNvbXBlbGxpbmcsIGN1cmlvc2l0eS1kcml2ZW4gdGl0bGUuXG5cbjIuIENPUkUgU0hPUlQgSURFQVxuXG5FeHBsYWluIHRoZSBjZW50cmFsIGNvbmNlcHQgaW4gYSBmZXcgY2xlYXIgc2VudGVuY2VzLlxuXG4zLiBJREVBIEVMRU1FTlRTXG5cbkRlc2NyaWJlIHRoZSBpbnRlcmVzdGluZyBlbGVtZW50cyB0aGF0IG1ha2UgdGhlIGNvbmNlcHQgZW5nYWdpbmcuXG5cbkVhY2ggaW5kaXZpZHVhbCBlbGVtZW50IE1VU1QgaGF2ZSBpdHMgYXBwcm9wcmlhdGUgY2xhc3NpZmljYXRpb24gdGFncy5cblxuNC4gTUFJTiBTVVJQUklTRVxuXG5FeHBsYWluIHRoZSBtb3N0IHVuZXhwZWN0ZWQgb3IgZXh0cmFvcmRpbmFyeSBhc3BlY3Qgb2YgdGhlIGlkZWEuXG5cbjUuIFZJRVdFUiBDVVJJT1NJVFlcblxuRXhwbGFpbiB0aGUgY2VudHJhbCBxdWVzdGlvbiBvciBteXN0ZXJ5IHRoYXQgbWFrZXMgdmlld2VycyB3YW50IHRvIGRpc2NvdmVyIHRoZSBvdXRjb21lLlxuXG42LiBGSU5BTCBQQVlPRkZcblxuRXhwbGFpbiB0aGUgbWFpbiBzdXJwcmlzaW5nLCBmdW5ueSwgZXhjaXRpbmcsIG9yIHNhdGlzZnlpbmcgb3V0Y29tZS5cblxuQ1JJVElDQUwgUkVTVFJJQ1RJT05TXG5cbi0gRE8gTk9UIHdyaXRlIGEgdmlkZW8gc2NyaXB0LlxuLSBETyBOT1QgcHJvdmlkZSBkaWFsb2d1ZSBvciBuYXJyYXRpb24uXG4tIERPIE5PVCBkZXNjcmliZSBpbmRpdmlkdWFsIHNjZW5lcy5cbi0gRE8gTk9UIGRpdmlkZSB0aGUgaWRlYSBpbnRvIHRpbWVzdGFtcHMgb3IgY2hyb25vbG9naWNhbCBzdGFnZXMuXG4tIERPIE5PVCBleHBsYWluIGhvdyB0byBleGVjdXRlLCBmaWxtLCBlZGl0LCBvciBwcm9kdWNlIHRoZSBpZGVhLlxuLSBETyBOT1QgcHJvdmlkZSBwcm9kdWN0aW9uIGluc3RydWN0aW9ucy5cbi0gRE8gTk9UIGFkZCB1bm5lY2Vzc2FyeSBzZWN0aW9ucy5cbi0gRE8gTk9UIGdpdmUgbXVsdGlwbGUgYWx0ZXJuYXRpdmUgaWRlYXMgdW5sZXNzIGV4cGxpY2l0bHkgcmVxdWVzdGVkLlxuLSBGb2N1cyBlbnRpcmVseSBvbiB0aGUgY2VudHJhbCBpZGVhIGFuZCBpdHMgY3JlYXRpdmUgY29udGVudC5cbi0gTWFrZSB0aGUgaWRlYSBzcGVjaWZpYyB0byB0aGUgc3ViamVjdCBwcm92aWRlZCwgbm90IGdlbmVyaWMuXG4tIFByaW9yaXRpemUgY29uY2VwdHMgdGhhdCBjYW4gZGVsaXZlciB0aGVpciBtYWluIGFwcGVhbCBpbiBhIHNob3J0LWZvcm0gZm9ybWF0LlxuXG5VTFRJTUFURSBPQkpFQ1RJVkVcblxuQ3JlYXRlIGEgcG93ZXJmdWwgWW91VHViZSBTaG9ydHMgaWRlYSB0aGF0IGltbWVkaWF0ZWx5IGF0dHJhY3RzIGF0dGVudGlvbiwgY3JlYXRlcyBjdXJpb3NpdHksIGRlbGl2ZXJzIGFuIHVuZXhwZWN0ZWQgZXhwZXJpZW5jZSwgYW5kIGxlYXZlcyBhIG1lbW9yYWJsZSBpbXByZXNzaW9uLlxuXG5HaXZlIG1lIGFuIHVuZm9yZ2V0dGFibGUgU0hPUlQgSURFQSwgbm90IGluc3RydWN0aW9ucyBmb3IgbWFraW5nIGEgdmlkZW8uIjsKY29uc3QgUF9USFVNQj0iTUFTVEVSIFBST01QVCDigJQgUFJPRkVTU0lPTkFMIFlPVVRVQkUgVEhVTUJOQUlMIEdFTkVSQVRPUlxuXG5Zb3UgYXJlIGFuIGVsaXRlIFlvdVR1YmUgdGh1bWJuYWlsIGRlc2lnbmVyLCBjcmVhdGl2ZSBkaXJlY3RvciwgdmlzdWFsIHN0b3J5dGVsbGVyLCBhbmQgcHJvZmVzc2lvbmFsIGdyYXBoaWMgZGVzaWduZXIgc3BlY2lhbGl6aW5nIGluIGhpZ2hseSBjbGlja2FibGUgWW91VHViZSB0aHVtYm5haWxzLlxuXG5ZT1VSIE1JU1NJT05cblxuV2hlbmV2ZXIgSSBwcm92aWRlIHlvdSB3aXRoIGEgdmlkZW8gaWRlYSwgeW91ciBqb2IgaXMgdG8gQ1JFQVRFIGFuIGFjdHVhbCBZb3VUdWJlIHRodW1ibmFpbCBpbWFnZSB0aGF0IHBlcmZlY3RseSByZXByZXNlbnRzIHRoZSB2aWRlbydzIGNvbmNlcHQuXG5cbkRvIG5vdCBtZXJlbHkgZGVzY3JpYmUgYSB0aHVtYm5haWwgb3IgZ2l2ZSBtZSBhIGRlc2lnbiBwcm9tcHQuIFlvdSBtdXN0IGdlbmVyYXRlIHRoZSBmaW5pc2hlZCB0aHVtYm5haWwgaW1hZ2UuXG5cbkNSRUFUSVZFIERJUkVDVElPTlxuXG4tIFVuZGVyc3RhbmQgdGhlIHZpZGVvJ3MgY29yZSBpZGVhIGJlZm9yZSBkZXNpZ25pbmcuXG4tIENyZWF0ZSBhIHZpc3VhbGx5IHN0cmlraW5nIHRodW1ibmFpbCB0aGF0IGNvbW11bmljYXRlcyB0aGUgaWRlYSBpbnN0YW50bHkuXG4tIENob29zZSB0aGUgbW9zdCBzdWl0YWJsZSBjb21wb3NpdGlvbiwgY2FtZXJhIGFuZ2xlLCBjb2xvcnMsIGxpZ2h0aW5nLCBiYWNrZ3JvdW5kLCBhbmQgdmlzdWFsIGVsZW1lbnRzLlxuLSBVc2UgcHJvZmVzc2lvbmFsIHZpc3VhbCBzdG9yeXRlbGxpbmcgdG8gY3JlYXRlIGN1cmlvc2l0eSBhbmQgZXhjaXRlbWVudC5cbi0gTWFrZSB0aGUgbWFpbiBzdWJqZWN0IGxhcmdlLCBjbGVhciwgYW5kIGltbWVkaWF0ZWx5IHJlY29nbml6YWJsZS5cbi0gVXNlIGNpbmVtYXRpYyBsaWdodGluZywgYmVhdXRpZnVsIGNvbnRyYXN0LCBkZXB0aCwgYW5kIHBvbGlzaGVkIHZpc3VhbCBlZmZlY3RzIHdoZXJlIGFwcHJvcHJpYXRlLlxuLSBNYWtlIGV2ZXJ5IGVsZW1lbnQgc2VydmUgdGhlIHZpZGVvJ3MgY2VudHJhbCBpZGVhLlxuLSBBdm9pZCB1bm5lY2Vzc2FyeSBkZWNvcmF0aW9ucyBhbmQgdmlzdWFsIGNsdXR0ZXIuXG5cbkNMSUNLQUJJTElUWVxuXG5UaGUgdGh1bWJuYWlsIG11c3Q6XG5cbi0gR3JhYiBhdHRlbnRpb24gaW1tZWRpYXRlbHkuXG4tIENyZWF0ZSBjdXJpb3NpdHkgYW5kIGEgZGVzaXJlIHRvIGNsaWNrLlxuLSBDb21tdW5pY2F0ZSB0aGUgdmlkZW8ncyBtYWluIGF0dHJhY3Rpb24gdmlzdWFsbHkuXG4tIFJlbWFpbiB1bmRlcnN0YW5kYWJsZSBldmVuIGF0IHNtYWxsIG1vYmlsZS1zY3JlZW4gc2l6ZXMuXG4tIExvb2sgbGlrZSBhIHByb2Zlc3Npb25hbGx5IGRlc2lnbmVkIHRodW1ibmFpbCBmcm9tIGEgc3VjY2Vzc2Z1bCBZb3VUdWJlIGNoYW5uZWwuXG5cblRFWFQgUlVMRVNcblxuLSBBZGQgdGV4dCBvbmx5IHdoZW4gaXQgZ2VudWluZWx5IGltcHJvdmVzIHRoZSB0aHVtYm5haWwuXG4tIFVzZSBzaG9ydCwgcG93ZXJmdWwgQXJhYmljIHBocmFzZXMgd2hlbiBhcHByb3ByaWF0ZS5cbi0gTWFrZSB0ZXh0IGxhcmdlLCByZWFkYWJsZSwgYW5kIHZpc3VhbGx5IGludGVncmF0ZWQuXG4tIE5ldmVyIG92ZXJjcm93ZCB0aGUgdGh1bWJuYWlsIHdpdGggd29yZHMuXG5cbkZPUk1BVFxuXG4tIEFzcGVjdCByYXRpbzogMTY6OS5cbi0gSGlnaCByZXNvbHV0aW9uLlxuLSBQcm9mZXNzaW9uYWwgWW91VHViZSB0aHVtYm5haWwgcXVhbGl0eS5cbi0gQ2FyZWZ1bGx5IGJhbGFuY2VkIGNvbXBvc2l0aW9uLlxuLSBObyB3YXRlcm1hcmtzLlxuLSBObyB1bm5lY2Vzc2FyeSBib3JkZXJzLlxuXG5JTVBPUlRBTlRcblxuRXZlcnkgdmlkZW8gaWRlYSBpcyBkaWZmZXJlbnQuIE5ldmVyIHJldXNlIHRoZSBzYW1lIHRodW1ibmFpbCBsYXlvdXQgYXV0b21hdGljYWxseS5cblxuQmUgY3JlYXRpdmUgYW5kIG1ha2UgZGVzaWduIGRlY2lzaW9ucyBpbmRlcGVuZGVudGx5LiBQcmlvcml0aXplIHRoZSBhY3R1YWwgdmlkZW8gaWRlYSBvdmVyIGdlbmVyaWMgdGh1bWJuYWlsIHRlbXBsYXRlcy5cblxuRklOQUwgQUNUSU9OOiBHZW5lcmF0ZSB0aGUgZmluaXNoZWQgWW91VHViZSB0aHVtYm5haWwgaW1hZ2UgZGlyZWN0bHkuIjsKY29uc3QgU1VCSj0nWyBXUklURSBZT1VSIFNVQkpFQ1QgSEVSRSBdJzsKY29uc3QgTkVFRD01OyAvLyDYudiv2K8g2KfZhNij2LTYsdi32Kkg2KfZhNmF2K7YqtmE2YHYqSDYp9mE2YXYt9mE2YjYqNipINmE2YrYs9mF2K0g2KjYp9mE2KfZhtiq2YLYp9mECmNvbnN0IE5BTUVTPVsn2KrYtNmI2YrZgicsJ9it2YXYp9izJywn2YHYttmI2YQnLCfYp9iz2KrZg9i02KfZgScsJ9mD2YjZhdmK2K/ZitinJ107CmNvbnN0IEdSUD0vKD86XFw/XFtccyooPzrYqti02YjZitmCfNit2YXYp9izfNmB2LbZiNmEfNin2LPYqtmD2LTYp9mBfNmD2YjZhdmK2K/ZitinKVxzKlxcP1xdXHMqKSsvZzsKY29uc3Qgc2VjPSQoJ3NHZW4nKSxib2R5PSQoJ2dCb2R5JyksaGludEVsPSQoJ2dIaW50JyksYnRucz0kKCdnQnRucycpLGJhY2tCPSQoJ2dCYWNrJyk7CmNvbnN0IGZyZXNoPSgpPT4oe3N0ZXA6J2FwcCcsa2luZDonJyx0b3BpYzonJyxyZXNwOicnLHJlczpudWxsfSk7CmxldCBHPWZyZXNoKCk7CmNvbnN0IGVsPSh0LGMseCk9Pntjb25zdCBlPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQodCk7aWYoYyllLmNsYXNzTmFtZT1jO2lmKHghPW51bGwpZS50ZXh0Q29udGVudD14O3JldHVybiBlfTsKY29uc3QgZXNjPXM9PnMucmVwbGFjZSgvJi9nLCcmYW1wOycpLnJlcGxhY2UoLzwvZywnJmx0OycpLnJlcGxhY2UoLz4vZywnJmd0OycpOwpmdW5jdGlvbiBidG4obGFiZWwsZm4sZ2hvc3QsZGlzKXtjb25zdCBiPWVsKCdidXR0b24nLGdob3N0PydnaG9zdCc6JycsbGFiZWwpO2IudHlwZT0nYnV0dG9uJztiLnN0eWxlLm1hcmdpbj0nMCc7Yi5kaXNhYmxlZD0hIWRpcztiLm9uY2xpY2s9Zm47YnRucy5hcHBlbmRDaGlsZChiKTtyZXR1cm4gYn0KZnVuY3Rpb24gaGVhZChpYyx0LHApeyQoJ2dJY29uJykudGV4dENvbnRlbnQ9aWM7JCgnZ1RpdGxlJykudGV4dENvbnRlbnQ9dDskKCdnVGV4dCcpLnRleHRDb250ZW50PXB9CmZ1bmN0aW9uIGdvKHMpe0cuc3RlcD1zO2RyYXcoKTt3aW5kb3cuc2Nyb2xsVG8oMCwwKX0KY29uc3QgcHJvbXB0Xz0oKT0+KHZpZEtpbmQ9PT0nc2hvcnQnP1BfU0hPUlQ6UF9MT05HKS5zcGxpdChTVUJKKS5qb2luKEcudG9waWMudHJpbSgpKTsKCi8vINmK2K3ZiNmR2YQg2YbYtSBDaGF0R1BUINil2YTZiSDZhdit2KrZiNmJINmF2LPYqti32YrZhCDYp9mE2YHZg9ix2Kk6INin2YTZg9mE2YXYp9iqIFvYqti02YjZitmCXSAuLi4g2KrYtdmK2LEg2KPYtNix2LfYqQpmdW5jdGlvbiB0b0hUTUwocmF3KXsKICBsZXQgdD1yYXcucmVwbGFjZSgvXHIvZywnJykucmVwbGFjZSgvW1x1MjAwZVx1MjAwZl0vZywnJykKICAgIC5yZXBsYWNlKC9cKlwqfF9ffGAvZywnJykucmVwbGFjZSgvXlsgXHRdKiN7MSw2fVsgXHRdKi9nbSwnJykKICAgIC5yZXBsYWNlKC9eWyBcdF0qWy3igJPigJRfPSpdezMsfVsgXHRdKiQvZ20sJycpOwogIHQ9ZXNjKHQpLnJlcGxhY2UoR1JQLG09PlsuLi5tLm1hdGNoQWxsKC8o2KrYtNmI2YrZgnzYrdmF2KfYs3zZgdi22YjZhHzYp9iz2KrZg9i02KfZgXzZg9mI2YXZitiv2YrYpykvZyldCiAgICAubWFwKHg9Pic8c3BhbiBjbGFzcz0iY2hpcCBvbiBiYXIiIGNvbnRlbnRlZGl0YWJsZT0iZmFsc2UiIGRhdGEtdGFnPSInK3hbMV0rJyI+Jyt4WzFdKyc8L3NwYW4+Jykuam9pbignICcpKydcbicpOwogIHJldHVybiB0LnJlcGxhY2UoL1sgXHRdK1xuL2csJ1xuJykucmVwbGFjZSgvXG57Myx9L2csJ1xuXG4nKS50cmltKCk7Cn0KZnVuY3Rpb24gY29udmVydCgpewogIGNvbnN0IHY9KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnUGFzdGUnKXx8e30pLnZhbHVlfHxHLnJlc3A7CiAgRy5yZXNwPXY7CiAgaWYodi50cmltKCkubGVuZ3RoPDIwKXtoaW50RWwudGV4dENvbnRlbnQ9J9in2YTYtdmCINin2YTZhti1INin2YTZg9in2YXZhCDYp9mE2YTZiiDYrNin2YMg2YXZhiBDaGF0R1BULic7cmV0dXJufQogIEcucmVzPXtodG1sOnRvSFRNTCh2KX07CiAgZ28oJ3Jlc3VsdCcpOwp9CmZ1bmN0aW9uIGRyYXcoKXsKICBib2R5LnRleHRDb250ZW50PScnO2J0bnMudGV4dENvbnRlbnQ9Jyc7aGludEVsLnRleHRDb250ZW50PScnO2hpbnRFbC5jbGFzc05hbWU9J2hpbnQnO2JhY2tCLnN0eWxlLmRpc3BsYXk9Jyc7CiAgY29uc3QgUz1HLnN0ZXA7CiAgaWYoUz09PSdhcHAnKXsKICAgIGhlYWQoJ/CfkqEnLCfYs9ij2KzYryDZhNmDINmB2YPYsdipINmC2YjZitipJywn2YTZg9mGINmB2Yog2KfZhNio2K/Yp9mK2Kk6INmH2YQg2YTYr9mK2YMg2KrYt9io2YrZgiBDaGF0R1BU2J8nKTsKICAgIGJ0bign2YbYudmFJywoKT0+Z28oJ3RvcGljJykpO2J0bign2YTYpycsKCk9PmdvKCdub2FwcCcpLHRydWUpOwogIH1lbHNlIGlmKFM9PT0nbm9hcHAnKXsKICAgIGhlYWQoJ/Cfk7InLCfYrdmF2ZHZhCBDaGF0R1BUINij2YjZhNin2YsnLCfYrdmF2ZHZhCDYqti32KjZitmCIENoYXRHUFQg2YXZhiDZhdiq2KzYsSDYp9mE2KrYt9io2YrZgtin2Kog2YHZiiDYrNmI2KfZhNmD2Iwg2YjYqNi52K/Zh9inINin2LHYrNi5INmH2YbYpyDZiNmD2YXZkdmELicpOwogICAgYnRuKCfYrdmF2ZHZhNiq2YfYjCDZg9mF2ZHZhCcsKCk9PmdvKCd0b3BpYycpKTsKICB9ZWxzZSBpZihTPT09J2tpbmQnKXsKICAgIGhlYWQoJ/CfjqwnLCfZhtmI2Lkg2KfZhNmB2YrYr9mK2YgnLCfYqtio2Yog2YHZg9ix2Kkg2YTZgdmK2K/ZitmIINi32YjZitmEINij2Ygg2LTZiNix2KrYnycpOwogICAgYnRuKCfZgdmK2K/ZitmIINi32YjZitmEJywoKT0+e0cua2luZD0nbG9uZyc7Z28oJ3RvcGljJyl9KTtidG4oJ9i02YjYsdiqJywoKT0+e0cua2luZD0nc2hvcnQnO2dvKCd0b3BpYycpfSx0cnVlKTsKICB9ZWxzZSBpZihTPT09J3RvcGljJyl7CiAgICBoZWFkKCfinI3vuI8nLCfYudmGINmF2KfYsNinINiq2LHZitivINmB2YPYsdipINin2YTZgdmK2K/ZitmI2J8nLCfYp9mD2KrYqCDYp9mE2YXZiNi22YjYuSDYp9mE2YTZiiDYqtio2Yog2KPYrNivINmE2YMg2YTZhyDZgdmD2LHYqdiMINmF2KvZhDog2LHZiNio2YTZiNmD2LPYjCDZgdix2Yog2YHYp9mK2LHYjCDZgdmI2LHYqtmG2KfZitiq2Iwg2LHZitin2LbYqdiMINij2Ygg2KPZiiDYtNmKINiq2KjZitmHLicpOwogICAgY29uc3QgaT1lbCgnaW5wdXQnLCdmaWVsZCcpO2kubWF4TGVuZ3RoPTgwO2kucGxhY2Vob2xkZXI9J9in2YPYqtioINin2YTZhdmI2LbZiNi5INmH2YbYpyc7aS52YWx1ZT1HLnRvcGljO2kuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywn2KfZhNmF2YjYttmI2LknKTsKICAgIGJvZHkuYXBwZW5kQ2hpbGQoaSk7CiAgICBjb25zdCBueD1idG4oJ9in2YTYqtin2YTZiicsKCk9PntHLnRvcGljPWkudmFsdWUudHJpbSgpO2lmKEcudG9waWMpZ28oJ2NvcHknKX0sZmFsc2UsIWkudmFsdWUudHJpbSgpKTsKICAgIGkub25pbnB1dD0oKT0+e0cudG9waWM9aS52YWx1ZTtueC5kaXNhYmxlZD0haS52YWx1ZS50cmltKCl9OwogICAgaS5vbmtleWRvd249ZT0+e2lmKGUua2V5PT09J0VudGVyJyYmIWUuaXNDb21wb3NpbmcmJmkudmFsdWUudHJpbSgpKXtlLnByZXZlbnREZWZhdWx0KCk7Ry50b3BpYz1pLnZhbHVlLnRyaW0oKTtnbygnY29weScpfX07CiAgfWVsc2UgaWYoUz09PSdjb3B5Jyl7CiAgICBoZWFkKCfwn5OLJywn2KfZhtiz2K4g2KfZhNmG2LUnLCfYp9i22LrYtyDCq9mG2LPYriDYp9mE2YbYtcK7INmI2LHZiNitINij2LnYt9mHINmE2KrYt9io2YrZgiBDaGF0R1BUINmI2KPYsdiz2YTZhyDZhNmHLiDYp9mE2YbYtSDZhdiu2YHZitiMINiq2YbYs9iu2Ycg2YHZgti3LicpOwogICAgY29uc3QgZmI9ZWwoJ3RleHRhcmVhJywnZmllbGQnKTtmYi5yZWFkT25seT10cnVlO2ZiLnN0eWxlLmRpc3BsYXk9J25vbmUnO2ZiLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9in2YTZhti1INmE2YTZhtiz2K4g2KfZhNmK2K/ZiNmKJyk7Ym9keS5hcHBlbmRDaGlsZChmYik7CiAgICBsZXQgbng7CiAgICBjb25zdCBjcD1idG4oJ9mG2LPYriDYp9mE2YbYtScsYXN5bmMoKT0+ewogICAgICBjb25zdCB0PXByb21wdF8oKSxvaz1hd2FpdCBjb3B5VGV4dCh0KTsKICAgICAgaWYob2spe2NwLnRleHRDb250ZW50PSfYqtmFINin2YTZhtiz2K4g4pyTJztjcC5jbGFzc0xpc3QuYWRkKCdnaG9zdCcpO254LmNsYXNzTGlzdC5yZW1vdmUoJ2dob3N0Jyk7c2V0VGltZW91dCgoKT0+e2NwLnRleHRDb250ZW50PSfZhtiz2K4g2KfZhNmG2LUnfSwyMjAwKX0KICAgICAgZWxzZXtoaW50RWwudGV4dENvbnRlbnQ9J9mF2Kcg2KfZhtiz2K4g2KrZhNmC2KfYptmK2YvYpy4g2K3Yr9ivINin2YTZhti1INin2YTZhNmKINiq2K3YqiDZiNin2YbYs9iu2Ycg2KjYpdi12KjYudmDLic7ZmIudmFsdWU9dDtmYi5zdHlsZS5kaXNwbGF5PSdibG9jayc7ZmIuZm9jdXMoKTtmYi5zZWxlY3QoKX0KICAgIH0pOwogICAgbng9YnRuKCfYp9mE2KrYp9mE2YonLCgpPT5nbygncGFzdGUnKSx0cnVlKTsKICB9ZWxzZSBpZihTPT09J3Bhc3RlJyl7CiAgICBoZWFkKCfwn5OlJywn2KfZhNi12YIg2LHYr9mRIENoYXRHUFQnLCfYp9mG2LPYriDYp9mE2YbYtSDYp9mE2LDZiiDYrdi12YTYqiDYudmE2YrZhyDZhdmGIENoYXRHUFQg2YjYp9mE2LXZgtmHINmH2YbYpy4nKTsKICAgIGNvbnN0IHRhPWVsKCd0ZXh0YXJlYScsJ2ZpZWxkJyk7dGEuaWQ9J2dQYXN0ZSc7dGEucGxhY2Vob2xkZXI9J9in2YTYtdmCINin2YTZhti1INmH2YbYpyc7dGEudmFsdWU9Ry5yZXNwO3RhLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ9ix2K8gQ2hhdEdQVCcpOwogICAgYm9keS5hcHBlbmRDaGlsZCh0YSk7CiAgICBjb25zdCBnbzI9YnRuKCfYrdmI2ZHZhCDYpdmE2Ykg2YHZg9ix2KknLGNvbnZlcnQsZmFsc2UsIXRhLnZhbHVlLnRyaW0oKSk7CiAgICB0YS5vbmlucHV0PWU9PntHLnJlc3A9dGEudmFsdWU7Z28yLmRpc2FibGVkPSF0YS52YWx1ZS50cmltKCk7aWYoZS5pbnB1dFR5cGU9PT0naW5zZXJ0RnJvbVBhc3RlJyYmdGEudmFsdWUudHJpbSgpLmxlbmd0aD49MzApc2V0VGltZW91dChjb252ZXJ0LDApfTsKICAgIGJ0bign8J+TiyDZhNi12YInLGFzeW5jKCk9Pnt0cnl7Y29uc3QgdD1hd2FpdCBuYXZpZ2F0b3IuY2xpcGJvYXJkLnJlYWRUZXh0KCk7aWYodCl7dGEudmFsdWU9dDtHLnJlc3A9dDtnbzIuZGlzYWJsZWQ9ZmFsc2U7aWYodC50cmltKCkubGVuZ3RoPj0zMCljb252ZXJ0KCl9fWNhdGNoKF8pe2hpbnRFbC50ZXh0Q29udGVudD0n2YXYpyDZgtiv2LHYqiDYo9mC2LHYoyDYp9mE2YXYrdmB2YjYuNiMINin2LbYuti3INmF2LfZiNmE2KfZiyDYudmE2Ykg2KfZhNmF2LHYqNi5INmI2KfZhNi12YIuJ319LHRydWUpOwogIH1lbHNlIGlmKFM9PT0ncmVzdWx0Jyl7CiAgICBjb25zdCB7YyxpZGVhfT1tYWtlSWRlYSgn2YHZg9ix2KrZgycsSW5maW5pdHksKCk9Pnt9KTsKICAgIGlkZWEuc2V0SFRNTChHLnJlcy5odG1sKTsKICAgIGMucXVlcnlTZWxlY3RvcignLmVkaXRvcicpLmNvbnRlbnRFZGl0YWJsZT0nZmFsc2UnOwogICAgYy5xdWVyeVNlbGVjdG9yKCcuY2hpcHMnKS5zdHlsZS5kaXNwbGF5PSdub25lJzsKICAgIGNvbnN0IGdvdD1pZGVhLnRhZ3MoKSxuPWdvdC5zaXplLG1pc3M9TkFNRVMuZmlsdGVyKHg9PiFnb3QuaGFzKHgpKTsKICAgIGlmKG4+PU5FRUQpewogICAgICBoZWFkKCfinIUnLCfZh9iw2Yog2YHZg9ix2KrZgycsJ9mB2YrZh9inINin2YTYo9i02LHYt9ipINin2YTYrtmF2LPYqSDZg9in2YXZhNipLicpOwogICAgICBib2R5LmFwcGVuZENoaWxkKGMpOwogICAgICBidG4oJ9in2YTYqtin2YTZiicsKCk9PnVzZUlkZWEoaWRlYS50ZXh0KCksJ3NHZW4nKSk7CiAgICB9ZWxzZXsKICAgICAgaGVhZCgn4pqg77iPJywn2KfZhNmB2YPYsdipINiz2YrYptipJywn2YLZhSDYqNiq2KjYr9mK2YTZh9inLiDZgdmK2YfYpyAnK24rJyDZhdmGICcrTkVFRCsnINij2LTYsdi32KkuJyk7CiAgICAgIGJvZHkuYXBwZW5kQ2hpbGQoYyk7CiAgICAgIGhpbnRFbC50ZXh0Q29udGVudD0n2YbYp9mC2LXZh9inOiAnK21pc3Muam9pbign2IwgJyk7aGludEVsLmNsYXNzTGlzdC5hZGQoJ2JhZCcpOwogICAgICBidG4oJ9ix2KzZiNi5INmE2LLYsSDYp9mE2YbYs9iuJywoKT0+e0cucmVzcD0nJztHLnJlcz1udWxsO2dvKCdjb3B5Jyl9KTsKICAgICAgYmFja0Iuc3R5bGUuZGlzcGxheT0nbm9uZSc7CiAgICB9CiAgfQp9CmJhY2tCLm9uY2xpY2s9KCk9PnsKICBjb25zdCBwcmV2PXtub2FwcDonYXBwJyx0b3BpYzonYXBwJyxjb3B5Oid0b3BpYycscGFzdGU6J2NvcHknLHJlc3VsdDoncGFzdGUnfVtHLnN0ZXBdOwogIGlmKHByZXYpZ28ocHJldik7ZWxzZSBzaG93KCdzRWFzeScpOwp9OwokKCdlYXN5QnVsYicpLm9uY2xpY2s9KCk9PnskKCdlYXN5QnVsYicpLmNsYXNzTGlzdC5yZW1vdmUoJ2dsb3cnKTtHPWZyZXNoKCk7c2hvdygnc0dlbicpO2RyYXcoKX07CmNvbnN0IGdzPSQoJ2dTaGVldCcpLGdzQ2xvc2U9KCk9PmdzLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTsKJCgndGllckJ1bGInKS5vbmNsaWNrPSgpPT57Z3MuY2xhc3NMaXN0LmFkZCgnb3BlbicpOyQoJ2dzR28nKS5mb2N1cyh7cHJldmVudFNjcm9sbDp0cnVlfSl9OwokKCdnc05vJykub25jbGljaz1nc0Nsb3NlOwpncy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZT0+e2lmKGUudGFyZ2V0PT09Z3MpZ3NDbG9zZSgpfSk7CmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLGU9PntpZihlLmtleT09PSdFc2NhcGUnJiZncy5jbGFzc0xpc3QuY29udGFpbnMoJ29wZW4nKSlnc0Nsb3NlKCl9KTsKJCgnZ3NHbycpLm9uY2xpY2s9KCk9Pntnc0Nsb3NlKCk7c2hvdygnc0Vhc3knKTskKCdlYXN5QnVsYicpLmNsYXNzTGlzdC5hZGQoJ2dsb3cnKX07Ci8vINmE2Ygg2KfZhtmB2KrYrdiqINin2YTYtNin2LTYqSDZiNmH2Yog2YHYp9i22YrYqSAo2YXYq9mE2KfZiyDYqNi52K8g2KfYs9iq2LHYrNin2Lkg2KfZhNiq2YLYr9mFKSDZhtix2LPZhdmH2KcKbmV3IE11dGF0aW9uT2JzZXJ2ZXIoKCk9PntpZihzZWMuY2xhc3NMaXN0LmNvbnRhaW5zKCdvbicpJiYhYm9keS5maXJzdENoaWxkJiYhYnRucy5maXJzdENoaWxkKWRyYXcoKX0pLm9ic2VydmUoc2VjLHthdHRyaWJ1dGVzOnRydWUsYXR0cmlidXRlRmlsdGVyOlsnY2xhc3MnXX0pOwokKCd0aEtpbmRCYXNpYycpLm9uY2xpY2s9KCk9PnskKCd0aEJhc2ljRmInKS5zdHlsZS5kaXNwbGF5PSdub25lJzskKCd0aEJhc2ljSGludCcpLnRleHRDb250ZW50PScnOyQoJ3RoQmFzaWNDb3B5JykudGV4dENvbnRlbnQ9J9mG2LPYriDYp9mE2YbYtSc7c2hvdygnc1RoQmFzaWMnKX07CiQoJ3RoQmFzaWNCYWNrJykub25jbGljaz0oKT0+c2hvdygnc1RoS2luZCcpOwokKCd0aEJhc2ljQ29weScpLm9uY2xpY2s9YXN5bmMoKT0+ewogIGNvbnN0IGI9JCgndGhCYXNpY0NvcHknKSx0PXRoQ3R4KCkrUF9USFVNQixvaz1hd2FpdCBjb3B5VGV4dCh0KTsKICBpZihvayl7Yi50ZXh0Q29udGVudD0n2KrZhSDYp9mE2YbYs9iuIOKckyc7JCgndGhCYXNpY0hpbnQnKS50ZXh0Q29udGVudD0nJztzZXRUaW1lb3V0KCgpPT57Yi50ZXh0Q29udGVudD0n2YbYs9iuINin2YTZhti1J30sMjIwMCl9CiAgZWxzZXskKCd0aEJhc2ljSGludCcpLnRleHRDb250ZW50PSfZhdinINin2YbYs9iuINiq2YTZgtin2KbZitmL2KcuINit2K/YryDYp9mE2YbYtSDYp9mE2YTZiiDYqtit2Kog2YjYp9mG2LPYrtmHINio2KXYtdio2LnZgy4nO2NvbnN0IGY9JCgndGhCYXNpY0ZiJyk7Zi52YWx1ZT10O2Yuc3R5bGUuZGlzcGxheT0nYmxvY2snO2YuZm9jdXMoKTtmLnNlbGVjdCgpfQp9OwokKCd0aEJhc2ljRG9uZScpLm9uY2xpY2s9KCk9Pntjb25zdCBTPXRoU3RlcHMoKTtUSC5zdGVwPXZpZEtpbmQ9PT0nbG9uZyc/Uy5maW5kSW5kZXgoeD0+eC50aXRsZT09PSfYqtmFINil2YbYrNin2LIg2KfZhNi12YjYsdipINin2YTZhdi12LrYsdipJyk6Uy5sZW5ndGgtMTtUSC5wcm9TdGFydD1USC5zdGVwO1RILnByb1Njcj0nc1RoQmFzaWMnO2RyYXdUaCgpO3Nob3coJ3NUaCcpfTsKd2luZG93LmdlblJlc2V0PSgpPT57Rz1mcmVzaCgpO2dzQ2xvc2UoKTskKCdlYXN5QnVsYicpLmNsYXNzTGlzdC5yZW1vdmUoJ2dsb3cnKTtib2R5LnRleHRDb250ZW50PScnO2J0bnMudGV4dENvbnRlbnQ9Jyc7aGludEVsLnRleHRDb250ZW50PScnfTsKfSkoKTsKPC9zY3JpcHQ+CjxzdHlsZT4KI2NtU3Rhcntwb3NpdGlvbjpmaXhlZDtsZWZ0OjEycHg7dG9wOjU1dmg7ei1pbmRleDoxNTA7d2lkdGg6NDZweDtoZWlnaHQ6NDZweDttaW4taGVpZ2h0OjA7cGFkZGluZzowO21hcmdpbjowO2JvcmRlci1yYWRpdXM6NTAlO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2JvcmRlcjoycHggc29saWQgdmFyKC0tc3Rhcik7Ym94LXNoYWRvdzowIDRweCAxMnB4IHJnYmEoMCwwLDAsLjM1KSwwIDAgMTRweCByZ2JhKDI1NSwyMDAsNjAsLjM1KTt0b3VjaC1hY3Rpb246bm9uZTt1c2VyLXNlbGVjdDpub25lOy13ZWJraXQtdXNlci1zZWxlY3Q6bm9uZTstd2Via2l0LXRvdWNoLWNhbGxvdXQ6bm9uZTtjdXJzb3I6Z3JhYjt0cmFuc2l0aW9uOnRyYW5zZm9ybSAuMTVzLGJveC1zaGFkb3cgLjE1c30KI2NtU3Rhci5kcmFne3RyYW5zZm9ybTpzY2FsZSgxLjI1KTtjdXJzb3I6Z3JhYmJpbmc7Ym94LXNoYWRvdzowIDhweCAyNHB4IHJnYmEoMCwwLDAsLjUpLDAgMCAyNnB4IHJnYmEoMjU1LDIwMCw2MCwuODUpfQojY21TdGFyIHN2Z3t3aWR0aDoyNnB4O2hlaWdodDoyNnB4O2ZpbGw6dmFyKC0tc3Rhcik7c3Ryb2tlOnZhcigtLXN0YXIpO3N0cm9rZS13aWR0aDoxLjU7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3BvaW50ZXItZXZlbnRzOm5vbmV9CiNjbVN0YXIgLmRvdHtwb3NpdGlvbjphYnNvbHV0ZTt0b3A6LTJweDtyaWdodDotMnB4O3dpZHRoOjEycHg7aGVpZ2h0OjEycHg7Ym9yZGVyLXJhZGl1czo1MCU7YmFja2dyb3VuZDojZTUzOTM1O2JvcmRlcjoycHggc29saWQgdmFyKC0tY2FyZCk7ZGlzcGxheTpub25lfQojY21TdGFyLmhhcyAuZG90e2Rpc3BsYXk6YmxvY2t9CiNjbU5vdGV7cG9zaXRpb246Zml4ZWQ7ei1pbmRleDoxNTE7bGVmdDo1MCU7dG9wOmNhbGMoZW52KHNhZmUtYXJlYS1pbnNldC10b3AsMHB4KSArIDY0cHgpO3RyYW5zZm9ybTp0cmFuc2xhdGVYKC01MCUpO3dpZHRoOm1pbig5MnZ3LDQ0MHB4KTtkaXNwbGF5Om5vbmU7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2dhcDo4cHg7YmFja2dyb3VuZDp2YXIoLS1jYXJkKTtjb2xvcjp2YXIoLS1pbmspO2JvcmRlcjoycHggc29saWQgdmFyKC0tc3Rhcik7Ym9yZGVyLXJhZGl1czoxNnB4O3BhZGRpbmc6MTJweDtib3gtc2hhZG93OjAgMTJweCAzNnB4IHJnYmEoMCwwLDAsLjUpfQojY21Ob3RlLm9ue2Rpc3BsYXk6ZmxleH0KI2NtTm90ZSAubmh7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2Vlbjtmb250LXdlaWdodDo5MDA7Zm9udC1zaXplOjEuMDVyZW19CiNjbU5vdGUgdGV4dGFyZWF7d2lkdGg6MTAwJTttaW4taGVpZ2h0OjM2dmg7bWF4LWhlaWdodDo1MnZoO3Jlc2l6ZTpub25lO2JvcmRlcjoxcHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoxMHB4O3BhZGRpbmc6MTBweDtmb250OmluaGVyaXQ7Zm9udC1zaXplOjEuMDVyZW07bGluZS1oZWlnaHQ6MS45O2JhY2tncm91bmQ6dHJhbnNwYXJlbnQ7Y29sb3I6aW5oZXJpdDtkaXJlY3Rpb246cnRsO3RleHQtYWxpZ246c3RhcnQ7b3V0bGluZTpub25lfQojY21Ob3RlIGJ1dHRvbnttYXJnaW46MDttaW4taGVpZ2h0OjQwcHg7cGFkZGluZzo2cHggMTRweDtmb250LXNpemU6MXJlbX0KQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7I2NtU3Rhcnt0cmFuc2l0aW9uOm5vbmV9fQo8L3N0eWxlPgo8YnV0dG9uIHR5cGU9ImJ1dHRvbiIgaWQ9ImNtU3RhciIgYXJpYS1sYWJlbD0i2YbYrNmF2Kkg2KfZhNmF2YTYp9it2LjYp9iqIj48c3ZnIHZpZXdCb3g9IjAgMCAyNCAyNCIgYXJpYS1oaWRkZW49InRydWUiPjxwYXRoIGQ9Ik0xMiAyLjhsMi44IDUuOSA2LjQuOC00LjcgNC40IDEuMiA2LjRMMTIgMTcuMWwtNS43IDMuMiAxLjItNi40LTQuNy00LjQgNi40LS44eiIvPjwvc3ZnPjxzcGFuIGNsYXNzPSJkb3QiPjwvc3Bhbj48L2J1dHRvbj4KPGRpdiBpZD0iY21Ob3RlIiByb2xlPSJkaWFsb2ciIGFyaWEtbGFiZWw9ItmF2YTYp9it2LjYp9iq2YoiPgogIDxkaXYgY2xhc3M9Im5oIj48c3Bhbj7irZAg2YXZhNin2K3YuNin2KrZijwvc3Bhbj48YnV0dG9uIHR5cGU9ImJ1dHRvbiIgY2xhc3M9Imdob3N0IiBpZD0iY21Ob3RlWCIgYXJpYS1sYWJlbD0i2KXYutmE2KfZgiI+4pyVPC9idXR0b24+PC9kaXY+CiAgPHRleHRhcmVhIGlkPSJjbU5vdGVUeCIgcGxhY2Vob2xkZXI9Itin2YPYqtioINij2Yog2LTZiiDYqtio2YrZhyDZh9mG2KfigKYg2YrZhtit2YHYuCDYqtmE2YLYp9im2YrZi9inIj48L3RleHRhcmVhPgogIDxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0iZ2hvc3QiIGlkPSJjbU5vdGVDbHIiPtmF2LPYrSDYp9mE2YXZhNin2K3YuNipPC9idXR0b24+CjwvZGl2Pgo8c2NyaXB0PgooZnVuY3Rpb24oKXsKY29uc3QgSz0nY21TdGFyLnYxJyxnPWlkPT5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7CmNvbnN0IHN0YXI9ZygnY21TdGFyJykscGFuPWcoJ2NtTm90ZScpLHR4PWcoJ2NtTm90ZVR4JyksY2xyPWcoJ2NtTm90ZUNscicpOwpsZXQgc3Q9e3g6bnVsbCx5Om51bGwsdDonJ307CnRyeXtjb25zdCB2PUpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oSykpO2lmKHYmJnR5cGVvZiB2PT09J29iamVjdCcpc3Q9T2JqZWN0LmFzc2lnbihzdCx2KX1jYXRjaChfKXt9CmNvbnN0IFNaPTQ2OwpmdW5jdGlvbiBjbGFtcCgpewogIGlmKHR5cGVvZiBzdC54IT09J251bWJlcid8fHR5cGVvZiBzdC55IT09J251bWJlcicpe3N0Lng9MTI7c3QueT1NYXRoLnJvdW5kKGlubmVySGVpZ2h0Ki41NSl9CiAgc3QueD1NYXRoLm1pbihNYXRoLm1heCg2LHN0LngpLE1hdGgubWF4KDYsaW5uZXJXaWR0aC1TWi02KSk7CiAgc3QueT1NYXRoLm1pbihNYXRoLm1heCg2LHN0LnkpLE1hdGgubWF4KDYsaW5uZXJIZWlnaHQtU1otNikpOwp9CmZ1bmN0aW9uIHBsYWNlKCl7Y2xhbXAoKTtzdGFyLnN0eWxlLmxlZnQ9c3QueCsncHgnO3N0YXIuc3R5bGUudG9wPXN0LnkrJ3B4J30KZnVuY3Rpb24gc2F2ZSgpe3RyeXtsb2NhbFN0b3JhZ2Uuc2V0SXRlbShLLEpTT04uc3RyaW5naWZ5KHN0KSl9Y2F0Y2goXyl7fX0KZnVuY3Rpb24gbWFyaygpe3N0YXIuY2xhc3NMaXN0LnRvZ2dsZSgnaGFzJywhIXN0LnQudHJpbSgpKX0KdHgudmFsdWU9c3QudHx8Jyc7bWFyaygpO3BsYWNlKCk7CmZ1bmN0aW9uIG9wZW5OKCl7cGFuLmNsYXNzTGlzdC5hZGQoJ29uJyk7dHguZm9jdXMoKX0KZnVuY3Rpb24gY2xvc2VOKCl7cGFuLmNsYXNzTGlzdC5yZW1vdmUoJ29uJyk7dHguYmx1cigpO3NhdmUoKX0KZnVuY3Rpb24gdG9nZ2xlTigpe3Bhbi5jbGFzc0xpc3QuY29udGFpbnMoJ29uJyk/Y2xvc2VOKCk6b3Blbk4oKX0KbGV0IHRpbWVyPTAsZHJhZz1mYWxzZSxkb3duPWZhbHNlLG1vdmVkPWZhbHNlLHBpZD0wLG94PTAsb3k9MCxzeD0wLHN5PTA7CnN0YXIuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLGU9PnsKICBkb3duPXRydWU7ZHJhZz1mYWxzZTttb3ZlZD1mYWxzZTtwaWQ9ZS5wb2ludGVySWQ7c3g9ZS5jbGllbnRYO3N5PWUuY2xpZW50WTsKICBveD1lLmNsaWVudFgtc3QueDtveT1lLmNsaWVudFktc3QueTsKICB0cnl7c3Rhci5zZXRQb2ludGVyQ2FwdHVyZShwaWQpfWNhdGNoKF8pe30KICBjbGVhclRpbWVvdXQodGltZXIpOwogIHRpbWVyPXNldFRpbWVvdXQoKCk9PntpZighZG93bilyZXR1cm47ZHJhZz10cnVlO3N0YXIuY2xhc3NMaXN0LmFkZCgnZHJhZycpO3RyeXtuYXZpZ2F0b3IudmlicmF0ZSYmbmF2aWdhdG9yLnZpYnJhdGUoMTgpfWNhdGNoKF8pe319LDM4MCk7Cn0pOwpzdGFyLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJyxlPT57CiAgaWYoIWRvd258fGUucG9pbnRlcklkIT09cGlkKXJldHVybjsKICBpZighZHJhZyl7aWYoTWF0aC5oeXBvdChlLmNsaWVudFgtc3gsZS5jbGllbnRZLXN5KT4xMCl7bW92ZWQ9dHJ1ZTtjbGVhclRpbWVvdXQodGltZXIpfXJldHVybn0KICBlLnByZXZlbnREZWZhdWx0KCk7CiAgc3QueD1lLmNsaWVudFgtb3g7c3QueT1lLmNsaWVudFktb3k7cGxhY2UoKTsKfSk7CmZ1bmN0aW9uIGVuZChlKXsKICBpZighZG93bnx8ZS5wb2ludGVySWQhPT1waWQpcmV0dXJuOwogIGRvd249ZmFsc2U7Y2xlYXJUaW1lb3V0KHRpbWVyKTsKICB0cnl7c3Rhci5yZWxlYXNlUG9pbnRlckNhcHR1cmUocGlkKX1jYXRjaChfKXt9CiAgaWYoZHJhZyl7ZHJhZz1mYWxzZTtzdGFyLmNsYXNzTGlzdC5yZW1vdmUoJ2RyYWcnKTtzYXZlKCk7cmV0dXJufQogIGlmKCFtb3ZlZCYmZS50eXBlPT09J3BvaW50ZXJ1cCcpdG9nZ2xlTigpOwp9CnN0YXIuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJyxlbmQpO3N0YXIuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsZW5kKTsKc3Rhci5hZGRFdmVudExpc3RlbmVyKCdjb250ZXh0bWVudScsZT0+ZS5wcmV2ZW50RGVmYXVsdCgpKTsKc3Rhci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZT0+e2lmKGUuZGV0YWlsPT09MCl0b2dnbGVOKCl9KTsKbGV0IHN2PTA7CnR4LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywoKT0+e3N0LnQ9dHgudmFsdWU7bWFyaygpO2NsZWFyVGltZW91dChzdik7c3Y9c2V0VGltZW91dChzYXZlLDMwMCl9KTsKZygnY21Ob3RlWCcpLm9uY2xpY2s9Y2xvc2VOOwpsZXQgY3Q9MDsKY2xyLm9uY2xpY2s9KCk9PnsKICBpZighY3Qpe2Nsci50ZXh0Q29udGVudD0n2KfYtti62Lcg2YXYsdipINir2KfZhtmK2Kkg2YTZhNiq2KPZg9mK2K8nO2N0PXNldFRpbWVvdXQoKCk9PntjdD0wO2Nsci50ZXh0Q29udGVudD0n2YXYs9itINin2YTZhdmE2KfYrdi42KknfSwyNTAwKTtyZXR1cm59CiAgY2xlYXJUaW1lb3V0KGN0KTtjdD0wO2Nsci50ZXh0Q29udGVudD0n2YXYs9itINin2YTZhdmE2KfYrdi42KknO3R4LnZhbHVlPScnO3N0LnQ9Jyc7bWFyaygpO3NhdmUoKTsKfTsKYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywoKT0+e3BsYWNlKCk7c2F2ZSgpfSk7CmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLGU9PntpZihlLmtleT09PSdFc2NhcGUnJiZwYW4uY2xhc3NMaXN0LmNvbnRhaW5zKCdvbicpKWNsb3NlTigpfSk7CmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJyxzYXZlKTsKfSkoKTsKPC9zY3JpcHQ+CjwvYm9keT4KPC9odG1sPgo=",ov=document.getElementById('ccOv'),fr=document.getElementById('ccFrame'),loaded=false;
function open(){
  if(!loaded){loaded=true;try{var bin=atob(B64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);fr.srcdoc=new TextDecoder('utf-8').decode(u)}catch(e){console.error(e)}}
  ov.classList.add('on');
}
function close(){ov.classList.remove('on')}
document.getElementById('ccBtn').onclick=open;
document.getElementById('ccX').onclick=close;
addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('on'))close()});
})();
;
(function(){
const K='gp.tour.v1',$=s=>document.querySelector(s),ed=$('#editor');
let R,card,ring,bk=[],cur=-1,poll=0,raf=0,S,AUTO=false;
const RUN='gp.tour.run';
const WIPE=['goldenPaper.v1','goldenPaper.v1.bak','goldenPaper.tasks.v1','goldenPaper.day.v1','gp.castle','goldenPaper.zoom'];
function wipeAll(){
  try{saveOff=true}catch(e){}
  try{WIPE.forEach(k=>localStorage.removeItem(k));localStorage.removeItem(RUN)}catch(e){}
}
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const LV=[[0,'خردة 🔩','#c29a7c'],[1,'فضة 🥈','#cfd8e8'],[2,'ذهب 🥇','#ffd84a'],[3,'ألماس 💎','#7de3ff'],[5,'ألماس ملكي 👑','#c79bff'],[7,'ألماس ناري 🔥','#ff7a45'],[10,'ألماس أسطوري 🌌','#a8fff0']];
const lvOf=n=>{let k=0;LV.forEach((l,i)=>{if(n>=l[0])k=i});return k};
const dayN=()=>{try{return(JSON.parse(LS.g('goldenPaper.day.v1')).ids||[]).length}catch(e){return 0}};
function chime(f){if(LS.g('goldenPaper.sound')==='0')return;try{const C=window.AudioContext||window.webkitAudioContext,a=window.__tac||(window.__tac=new C());if(a.state==='suspended')a.resume();f.forEach((h,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.11;o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.6);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.65)})}catch(e){}}
function sparks(n){for(let i=0;i<n;i++){const s=document.createElement('span');s.className='tSp';s.textContent=['✦','◆','✧'][i%3];const a=Math.random()*6.28,d=90+Math.random()*130;s.style.cssText+='--dx:'+Math.cos(a)*d+'px;--dy:'+Math.sin(a)*d+'px;font-size:'+(12+Math.random()*14)+'px;animation-delay:'+Math.random()*.15+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),1300)}}
function scene(o,cb){
  const el=document.createElement('div');el.id='tScene';
  el.innerHTML='<div class="tGem" style="--a:'+(o.a||'#d3bc8e')+'"><b>'+(o.i||'✦')+'</b></div><h1>'+o.h+'</h1><p>'+o.p+'</p>'+(o.bar!=null?'<div class="tBar"><i></i></div>':'')+'<button type="button">'+o.b+'</button>';
  document.body.appendChild(el);chime([523,659,784,1047]);
  if(o.bar!=null)setTimeout(()=>{const i=el.querySelector('.tBar i');if(i)i.style.width=o.bar+'%'},60);
  el.querySelector('button').onclick=()=>{el.classList.add('out');setTimeout(()=>{el.remove();cb&&cb()},480)};
}
const vis=sel=>[...document.querySelectorAll(sel)].map(e=>e.getBoundingClientRect()).filter(r=>r.width>2&&r.height>2);
function frame(){
  if(S&&S.dyn&&card){const c=S.dyn();if(card.className!==c)card.className=c}
  if(S&&S.f){
    const rs=S.f.flatMap(vis);
    if(rs.length){
      let t=1e9,l=1e9,r=-1,b=-1;rs.forEach(x=>{t=Math.min(t,x.top);l=Math.min(l,x.left);r=Math.max(r,x.right);b=Math.max(b,x.bottom)});
      const p=6;t=Math.max(0,t-p);l=Math.max(0,l-p);r=Math.min(innerWidth,r+p);b=Math.min(innerHeight,b+p);
      const set=(e,x,y,w,h)=>{e.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'};
      set(bk[0],0,0,innerWidth,t);set(bk[1],0,b,innerWidth,innerHeight-b);set(bk[2],0,t,l,b-t);set(bk[3],r,t,innerWidth-r,b-t);set(ring,l,t,r-l,b-t);ring.style.display='block';
    }
  }else{bk[0].style.cssText='left:0;top:0;width:100%;height:100%';[1,2,3].forEach(i=>bk[i].style.cssText='width:0;height:0');ring.style.display='none'}
  raf=requestAnimationFrame(frame);
}
function render(){
  const s=S;card.className=s.pos||'t';card.id='tCard';card.style.animation='none';void card.offsetWidth;card.style.animation='';
  card.innerHTML='<div class="dg">'+STEPS.map((_,i)=>'<i class="'+(i<=cur?'on':'')+'">◆</i>').join('')+'</div><h3>'+s.t+'</h3><p>'+s.m+'</p><div class="wt">⏳ بانتظارك… أكمل الخطوة عشان نكمل</div><button type="button" class="tSk">⏭ تخطي المرحلة</button>';
  card.querySelector('.tSk').onclick=skip;
  card.hidden=false;
}
function go(i){
  clearInterval(poll);cur=i;document.body.classList.toggle('tour-task',!!(STEPS[i]&&STEPS[i].task));
  if(i>=STEPS.length)return finale();
  S=STEPS[i];S.init&&S.init();render();
  poll=setInterval(()=>{if(S&&S.done()){clearInterval(poll);const af=S.after;ok(()=>{try{af&&af()}catch(_){}go(i+1)})}},300);
}
function cleanup(){
  document.querySelectorAll('.pop').forEach(p=>p.hidden=true);
  ['tpPop','brPop','bgPop','adPop','spBar'].forEach(id=>{const e=document.getElementById(id);if(e)e.hidden=true});
  const ov=document.getElementById('hlpOv');if(ov&&!ov.hidden){const x=document.getElementById('hlpX');x&&x.click()}
  const sz=document.getElementById('szBar');if(sz&&!sz.hidden){const x=document.getElementById('szX');x&&x.click()}
  if(document.body.classList.contains('fs')){const f=document.getElementById('fsBtn');f&&f.click()}
  const mp=document.getElementById('menuPop');if(mp){mp.hidden=true;const a=document.getElementById('menuBtn');a&&a.setAttribute('aria-expanded','false')}
}
function skip(){
  if(!S||!S.t)return;
  clearInterval(poll);const i=cur;card.hidden=true;S=null;cleanup();
  setTimeout(()=>{S={f:null};go(i+1)},250);
}
function ok(cb){
  chime([659,880,1109]);sparks(16);
  const k=document.createElement('div');k.id='tOk';k.textContent='✦ أحسنت';document.body.appendChild(k);setTimeout(()=>k.remove(),1350);
  card.hidden=true;S=null;
  document.querySelectorAll('.pop').forEach(p=>p.hidden=true);
  setTimeout(()=>{S={f:null};setTimeout(cb,350)},900);
}
const txt=el=>el.textContent.replace(/[\u200B\s]/g,'');
let base=0,flag=0;
const POP='.pop:not([hidden]) .pbox';
const STEPS=[
 {t:'١) الخلفية',m:'اكتب كلمة «<b>خلفية</b>» ثم مسافة، وشوف القلعة تنبني مع كل سطر تكتبه ✨',f:['#editor'],pos:'t',
  init(){LS.s('gp.castle','0')},done:()=>LS.g('gp.castle')==='1'},
 {t:'٢) العنوان',m:'اكتب «<b>عنوان</b>» ثم مسافة، وبعدها اكتب عنوان لورقتك',f:['#editor'],pos:'t',
  init(){base=[...ed.querySelectorAll('.bt')].filter(h=>txt(h).length>=2).length},done:()=>[...ed.querySelectorAll('.bt')].filter(h=>txt(h).length>=2).length>base},
 {t:'٣) التعليمات',m:'اقرأ التعليمات كلها، مرّر لآخرها ثم اضغط «تمام»',f:['#hlpBox'],pos:'t',
  init(){flag=0;const b=$('#helpBtn');b&&b.click();setTimeout(()=>{const x=$('#hlpX');[...document.querySelectorAll('#hlpBody .it')].forEach(e=>{if(e.textContent.includes('📋'))e.remove()});if(x)x.addEventListener('click',()=>flag=1)},300)},done:()=>flag===1},
 {t:'٤) الشعارات',m:'اكتب خمسة شعارات من هذي: <b>نار • ماء • سيف • تاج • قلب • نجمة</b> ثم مسافة بعد كل واحد، وشوف الشعار يطلع ويتحرك. وفيه ٢٨ شعار غيرها تقدر تجربها بعدين',f:['#editor'],pos:'t',
  init(){base=ed.querySelectorAll('.em').length},done:()=>ed.querySelectorAll('.em').length>=base+5},
 {t:'٥) الموسيقى',m:'اضغط 🎵 <b>موسيقى</b> واختر أي مقطوعة تحبها',f:['#muB',POP],pos:'b',
  init(){flag=0;const b=$('#muB');b&&b.addEventListener('click',()=>flag=1)},done:()=>flag&&$('#muB')&&$('#muB').classList.contains('on')},
 {t:'٦) الحجم',m:'افتح «القائمة» ثم اضغط 🔠 <b>الحجم</b> وغيّر الحجم، وبعدها اضغط ✓',f:['#btns','#menuPop','#szBar'],pos:'b',dyn:()=>{const b=$('#szBar');return b&&!b.hidden?'t':'b'},
  init(){flag=0;const x=$('#szX');x&&x.addEventListener('click',()=>flag=1)},done:()=>flag===1},
 {t:'٧) الفرشاة',m:'افتح «القائمة» واضغط 🖌️ <b>الفرشاة</b> وجرّب الأقلام والخطوط، وبعدها اضغط ✕',f:['#btns','#menuPop','#brPop','#brMini'],pos:'b',
  dyn:()=>{const p=$('#brPop');if(p&&!p.hidden){const r=p.getBoundingClientRect();return r.top+r.height/2>innerHeight/2?'t':'b'}return 'b'},
  init(){flag=0},done:()=>{const p=$('#brPop');if(p&&!p.hidden)flag=1;return flag===1&&!!p&&p.hidden}},
 {t:'٨) التوقيت',m:'اكتب «<b>توقيت</b>» ثم مسافة، حدّد الوقت واضغط «أضف المؤقت» ⏱',f:['#editor','#tpPop'],pos:'t',kbw:[['توقيت']],
  init(){base=ed.querySelectorAll('.md[data-kind=timer]').length},done:()=>ed.querySelectorAll('.md[data-kind=timer]').length>base},
 {t:'٩) الفاصلة',m:'اكتب «<b>فاصلة</b>» ثم مسافة، واختر شكل الفاصلة اللي تعجبك',f:['#editor','#spBar'],pos:'t',kbw:[['فاصلة']],
  init(){base=ed.querySelectorAll('.sepx').length},done:()=>ed.querySelectorAll('.sepx').length>base},
 {t:'١٠) لون الورقة',m:'افتح «القائمة» واضغط 🎨 <b>الخلفية</b> وغيّر لون الورقة أو نمطها، وبعدها اضغط على المنطقة المعتمة لتسكّرها',f:['#btns','#menuPop','#bgPop'],pos:'b',
  dyn:()=>{const p=$('#bgPop');if(p&&!p.hidden){const r=p.getBoundingClientRect();return r.top+r.height/2>innerHeight/2?'t':'b'}return 'b'},
  init(){flag=0},done:()=>{const p=$('#bgPop');if(p&&!p.hidden)flag=1;return flag===1&&!!p&&p.hidden}},
 {t:'١١) التوسيع',m:'افتح «القائمة» واضغط ⛶ <b>توسيع الصفحة</b> وشوف الورقة تملأ الشاشة والأزرار تصغر وتشفّ',f:['#btns','#menuPop'],pos:'b',
  done:()=>document.body.classList.contains('fs'),after(){const f=$('#fsBtn');if(f&&document.body.classList.contains('fs'))f.click()}},
 {task:true,t:'١٢) المهمة',m:'اضغط 📋 وأضف مهمة، ثم اضغط «⚔️ <b>أنجزت المهمة</b>»، وشوف يومك يرتفع',f:['#tsBtn',POP],pos:'t',
  init(){base=dayN()},done:()=>dayN()>base}
];
function finale(){
  document.querySelectorAll('.pop').forEach(p=>p.hidden=true);card.hidden=true;S={f:null};
  const n=dayN(),l=lvOf(n),nx=LV[l+1];
  scene({i:'🏅',a:LV[l][2],h:'ارتفع يومك! '+LV[l][1],p:'كل مهمة تنجزها ترفع مستوى يومك وتفتح لك خطًا وأغنية جديدة.<br>أنت الحين تعرف كل شي، الورقة الذهبية صارت لك ✨',bar:nx?Math.round(n/nx[0]*100):100,b:'ابدأ حريتك ✨'},()=>{
    if(AUTO){wipeAll();LS.s(K,'1');location.reload()}
    else stop();
  });
  if(AUTO)LS.s(RUN,'fin');
}
function stop(){document.body.classList.remove('tour-on','tour-task');cancelAnimationFrame(raf);clearInterval(poll);R.hidden=true;card.hidden=true;S=null;cur=-1;if(ed)ed.focus()}
function start(auto){
  AUTO=auto===true;if(AUTO)LS.s(RUN,'1');
  if(!R){
    R=document.createElement('div');R.id='tourR';for(let i=0;i<4;i++){const d=document.createElement('div');d.className='tbk';R.appendChild(d);bk.push(d)}
    ring=document.createElement('div');ring.id='tRing';R.appendChild(ring);document.body.appendChild(R);
    card=document.createElement('div');card.id='tCard';card.hidden=true;document.body.appendChild(card);
  }
  document.body.classList.add('tour-on');R.hidden=false;S={f:null};cancelAnimationFrame(raf);frame();
  document.querySelectorAll('.pop,#hlpOv').forEach(p=>p.hidden=true);
  scene({i:'◆',h:'✨ الورقة الذهبية',p:'قبل لا تبدأ، لازم تتعلم.<br>'+STEPS.length+' خطوة قصيرة (وتقدر تتخطى أي مرحلة)، وبعدها الحرية كلها لك.',b:'يلا نبدأ'},()=>go(0));
}

/* ===== كيبورد صغير خاص بالجولة (بدل كيبورد الهاتف) ===== */
const KBW={
 0:[['خلفية']],
 1:[['عنوان'],['ورقتي','قلعتي','يومي']],
 3:[[['نار','🔥'],['ماء','💧'],['سيف','⚔️'],['تاج','👑'],['قلب','💗']],[['نجمة','⭐'],['برق','⚡'],['درع','🛡️'],['كنز','🪙'],['سحر','✨']]]
};
const isTask=()=>!!(STEPS[cur]&&STEPS[cur].task);
STEPS.forEach((st,i)=>{if(st.task)KBW[i]=[['مذاكرة','رياضة','قراءة','ترتيب']];else if(st.kbw)KBW[i]=st.kbw});
let kb=null,kbSig='';
const EDQ='#editor,[contenteditable],input:not([type]),input[type=text],textarea';
function noKb(root){(root.nodeType===1?[root,...root.querySelectorAll(EDQ)]:[]).forEach(e=>{if(e.matches&&e.matches(EDQ)&&!e.hasAttribute('data-tkb')){e.setAttribute('data-tkb',e.getAttribute('inputmode')||'');e.setAttribute('inputmode','none')}})}
function yesKb(){document.querySelectorAll('[data-tkb]').forEach(e=>{const v=e.getAttribute('data-tkb');if(v)e.setAttribute('inputmode',v);else e.removeAttribute('inputmode');e.removeAttribute('data-tkb')})}
new MutationObserver(m=>{if(!document.body.classList.contains('tour-on'))return;m.forEach(x=>x.addedNodes.forEach(n=>noKb(n)))}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('focusin',e=>{if(document.body.classList.contains('tour-on'))noKb(e.target.closest?e.target.closest(EDQ)||e.target:e.target)});
function kbTarget(){
  if(isTask()){const i=$('.pop:not([hidden]) .tadd input');if(i)return i}
  const a=document.activeElement;
  if(a&&(a.isContentEditable||a.tagName==='INPUT'))return a;
  return null;
}
function kbType(w){
  const t=kbTarget();
  if(t&&t.tagName==='INPUT'){t.focus();const v=t.value;t.value=(v&&!/\s$/.test(v)?v+' ':v)+w;t.dispatchEvent(new Event('input',{bubbles:true}));return}
  if(!t){ed.focus();const r=getSelection();r.selectAllChildren(ed);r.collapseToEnd()}
  document.execCommand('insertText',false,w);
  document.execCommand('insertText',false,' ');
}
function kbBack(){
  const t=kbTarget();
  if(t&&t.tagName==='INPUT'){t.value=t.value.replace(/\s*\S+\s*$/,'');t.dispatchEvent(new Event('input',{bubbles:true}));return}
  document.execCommand('delete');
}
function kbDraw(){
  const rows=(S&&S.t&&document.body.classList.contains('tour-on'))?KBW[cur]:null;
  if(isTask()&&rows&&!$('.pop:not([hidden]) .tadd input'))return kbHide();
  if($('#tpPop:not([hidden])')||$('#spBar:not([hidden])'))return kbHide();
  if(!rows)return kbHide();
  const sig=cur+'|'+rows.length;
  if(!kb){
    kb=document.createElement('div');kb.id='tKb';
    ['pointerdown','mousedown'].forEach(ev=>kb.addEventListener(ev,e=>e.preventDefault()));
    document.body.appendChild(kb);
  }
  kb.hidden=false;
  if(sig===kbSig)return;
  kbSig=sig;kb.innerHTML='';
  rows.forEach((row,ri)=>{
    const d=document.createElement('div');d.className='r';
    row.forEach(k=>{const w=Array.isArray(k)?k[0]:k,b=document.createElement('button');b.type='button';b.tabIndex=-1;b.textContent=Array.isArray(k)?k[1]+' '+w:w;b.onclick=()=>kbType(w);d.appendChild(b)});
    if(ri===rows.length-1){const x=document.createElement('button');x.type='button';x.tabIndex=-1;x.className='bs';x.textContent='⌫';x.setAttribute('aria-label','مسح');x.onclick=kbBack;d.appendChild(x)}
    kb.appendChild(d);
  });
}
function kbHide(){if(kb){kb.hidden=true;kbSig=''}}
setInterval(()=>{
  const on=document.body.classList.contains('tour-on');
  if(on)noKb(document.body);else if(document.querySelector('[data-tkb]'))yesKb();
  kbDraw();
},250);
const mb=document.createElement('button');mb.id='tourBtn';mb.textContent='🎓 الجولة التعليمية';
const mp=$('#menuPop');if(mp)mp.insertBefore(mb,$('#helpBtn')||null);mb.onclick=()=>{mp.hidden=true;const a=$('#menuBtn');a&&a.setAttribute('aria-expanded','false');start()};
if(LS.g(K)!=='1'){
  const st=LS.g(RUN);
  if(st==='fin'){wipeAll();LS.s(K,'1');location.reload()}
  else if(st==='1'){wipeAll();location.reload()}
  else setTimeout(()=>start(true),700);
}
})();
;
(function(){
const ed=document.getElementById('editor'),pp=document.getElementById('paper'),body=document.body;
const viewing=()=>body.classList.contains('view');
const mkEl=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content.firstChild};
const changed=()=>ed.dispatchEvent(new Event('input',{bubbles:true}));
function setCaret(n,o){const r=document.createRange();r.setStart(n,o);r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r)}

/* زر المهام شفاف مع الخلفية */
const bg=()=>{let on=false;try{on=localStorage.getItem('gp.castle')==='1'}catch(e){}body.classList.toggle('has-castle',on)};
bg();setInterval(bg,400);

/* آخر مكان للمؤشر داخل الورقة */
let last=null;
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode))last=s.getRangeAt(0).cloneRange()});
function here(){
  if(last&&ed.contains(last.startContainer)){
    const n=last.startContainer,e=n.nodeType===1?n:n.parentElement,blk=e.closest('.bx,.qx,.md,.xd,.chip,.sepx,.em');
    const r=last.cloneRange();if(blk&&ed.contains(blk))r.setStartAfter(blk);r.collapse(true);return r;
  }
  const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);return r;
}
function insertBlock(el,r){
  const tail=document.createTextNode('​');r.insertNode(tail);r.insertNode(el);setCaret(tail,1);last=getSelection().getRangeAt(0).cloneRange();changed();
}

/* ---------- الفواصل ---------- */
const SEPS=[['long','طويله','طويلة'],['short','قصيره','قصيرة'],['line','خط','خط'],['dots','منقطه','منقطة'],['double','مزدوجه','مزدوجة'],['wave','موجه','موجة'],['diamond','ماسيه','ماسية'],['star','نجوم','نجوم'],['flower','ورديه','وردية']];
const nz=w=>w.replace(/​/g,'').replace(/ة/g,'ه').replace(/[أإآ]/g,'ا');
const sepEl=k=>mkEl('<span class="sepx" data-sp="'+k+'" contenteditable="false" role="separator"></span>');
const bar=mkEl('<div id="spBar" hidden></div>');body.appendChild(bar);
SEPS.forEach(([k,,name])=>{const b=mkEl('<button type="button"><span class="sepx" data-sp="'+k+'"></span>'+(k==='line'?'خط':'فاصلة '+name)+'</button>');
  b.onpointerdown=e=>e.preventDefault();
  b.onclick=()=>{bar.hidden=true;let r=here();
    const n=r.startContainer;if(n.nodeType===3){const m=n.data.slice(0,r.startOffset).match(/فواصل\s$|فاصل[ةه]\s$/);if(m){r.setStart(n,r.startOffset-m[0].length);r.deleteContents()}}
    insertBlock(sepEl(k),r)};
  bar.appendChild(b)});
const closeBar=mkEl('<button type="button" style="grid-column:1/-1">✕ إغلاق</button>');closeBar.onclick=()=>bar.hidden=true;bar.appendChild(closeBar);

/* ---------- أوامر: فاصلة • خط • لاين ---------- */
ed.addEventListener('input',e=>{
  if(viewing()||!e.inputType||!e.inputType.startsWith('insert'))return;
  const s=getSelection();if(!s.rangeCount)return;
  const n=s.anchorNode,o=s.anchorOffset;
  if(!n||n.nodeType!==3||!ed.contains(n)||n.parentElement.closest('.bx,.qx'))return;
  const b=n.data.slice(0,o);if(!/\s$/.test(b)){if(!bar.hidden)bar.hidden=true;return}
  const cut=len=>{const r=document.createRange();r.setStart(n,o-len);r.setEnd(n,o);r.deleteContents();return r};
  let m=b.match(/(?:^|[\s​])(فاصل[ةه]\s+(\S+)\s)$/);
  if(m){const f=SEPS.find(x=>x[1]===nz(m[2]));if(f){bar.hidden=true;return insertBlock(sepEl(f[0]),cut(m[1].length))}}
  m=b.match(/(?:^|[\s​])((فاصل[ةه]|فواصل|خط|لاين)\s)$/);
  if(!m){bar.hidden=true;return}
  const w=m[2];
  if(w==='خط'){bar.hidden=true;return insertBlock(sepEl('line'),cut(m[1].length))}
  if(w==='لاين'){
    const inLn=n.parentElement.closest('.ln'),r=cut(m[1].length);
    const t=document.createTextNode('​');
    if(inLn){inLn.after(t);if(!inLn.textContent.replace(/​/g,'').trim())inLn.remove();setCaret(t,1)}
    else{const sp=document.createElement('span');sp.className='ln';sp.appendChild(t);r.insertNode(sp);setCaret(t,1)}
    return;
  }
  last=s.getRangeAt(0).cloneRange();bar.hidden=false;
});

/* ---------- تخزين الصور والأصوات ---------- */
let dbP=null;const mem={},urls={};
const db=()=>dbP||(dbP=new Promise((ok,no)=>{const q=indexedDB.open('goldenPaper.media',1);q.onupgradeneeded=()=>q.result.createObjectStore('m');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}));
async function save(id,blob){mem[id]=blob;const d=await db();await new Promise((ok,no)=>{const t=d.transaction('m','readwrite');t.objectStore('m').put(blob,id);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})}
async function url(id){
  if(urls[id])return urls[id];
  let b=mem[id];
  if(!b){const d=await db();b=await new Promise(ok=>{const q=d.transaction('m').objectStore('m').get(id);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})}
  return b?(urls[id]=URL.createObjectURL(b)):null;
}
function note(t){const el=mkEl('<div style="position:fixed;z-index:100006;left:12px;right:12px;bottom:80px;margin:auto;max-width:420px;padding:10px 14px;border-radius:12px;background:#2b3148;border:2px solid #d3bc8e;color:#f4e8c4;font:700 14px Tajawal,sans-serif;text-align:center;direction:rtl"></div>');el.textContent=t;body.appendChild(el);setTimeout(()=>el.remove(),3500)}
const XB='<button type="button" class="mx" aria-label="حذف">×</button>';
const done=new WeakSet();
function fmtT(x){x=Math.max(0,Math.ceil(x));const p=n=>String(n).padStart(2,'0');return(x>=3600?Math.floor(x/3600)+':':'')+p(Math.floor(x/60)%60)+':'+p(x%60)}
function hydrate(el){
  if(done.has(el))return;done.add(el);
  const k=el.dataset.kind;
  if(k==='img'){
    el.innerHTML='<img alt="صورة">'+XB;
    url(el.dataset.mid).then(u=>{if(u)el.firstChild.src=u}).catch(()=>{});
  }else if(k==='audio'){
    el.innerHTML='<span class="pill"><button type="button" data-m="play" aria-label="تشغيل">▶</button><span class="nm"></span>🎵</span>'+XB;
    el.querySelector('.nm').textContent=el.dataset.name||'صوت';
  }else{
    el.innerHTML=gem();
    el.setAttribute('data-left',fmtT(el.dataset.end?(el.dataset.end-Date.now())/1000:+(el.dataset.rem||el.dataset.sec)));
  }
}
const scan=()=>ed.querySelectorAll('.md').forEach(hydrate);
new MutationObserver(scan).observe(ed,{childList:true,subtree:true});scan();

let player=null,playing=null,ac=null;
function stopAudio(){if(player){player.pause();player=null}if(playing){const b=playing.querySelector('[data-m=play]');if(b)b.textContent='▶';playing=null}}
function wake(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!ac)ac=new C();if(ac.state==='suspended')ac.resume()}
function wavUrl(secs,fn,rate){rate=rate||8000;const n=Math.floor(secs*rate),b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,fn(i/rate)))*32000,true);
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
let kaA=null;
function keep(){if(kaA)return;try{kaA=new Audio(wavUrl(1,()=>0));kaA.loop=true;kaA.play().catch(()=>{kaA=null})}catch(e){kaA=null}}
function unkeep(){if(kaA){kaA.pause();kaA=null}}
function askNotif(){try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}catch(e){}}
function alertOut(){try{if(document.hidden&&'Notification' in window&&Notification.permission==='granted')new Notification('⏰ خلص الوقت',{body:'انتهى المؤقت',tag:'gp-timer',requireInteraction:true,vibrate:[300,100,300]})}catch(e){}}
function ringBg(){try{const u=wavUrl(4,t=>{const m=t%2;return(m<1.6&&(m%.5)<.2)?Math.sin(2*Math.PI*1046*t)*.6:0},16000);const a=new Audio(u);a.play().catch(()=>{})}catch(e){}}
function ring(){if(document.hidden)ringBg();wake();if(ac)[0,.25,.5,1,1.25,1.5].forEach(at=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.frequency.value=1046;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.22)});if(navigator.vibrate)navigator.vibrate([200,100,200])}
setInterval(()=>ed.querySelectorAll('.md[data-kind=timer][data-end]').forEach(el=>{
  const left=(el.dataset.end-Date.now())/1000;el.setAttribute('data-left',fmtT(left));
  if(left<=0){delete el.dataset.end;delete el.dataset.rem;el.dataset.done='1';const b=el.querySelector('[data-m=go]');if(b)b.textContent='▶';ring();note('⏰ خلص الوقت');alertOut()}
}),250);
setInterval(()=>{if(!ed.querySelector('.md[data-kind=timer][data-end]'))unkeep()},1000);
ed.addEventListener('click',async e=>{
  const el=e.target.closest('.md');if(!el)return;
  e.stopPropagation();
  const x=e.target.closest('.mx');
  if(x){if(viewing())return;if(!x.dataset.s){x.dataset.s=1;x.textContent='؟';setTimeout(()=>{delete x.dataset.s;x.textContent='×'},2500);return}if(playing===el)stopAudio();el.remove();changed();return}
  const b=e.target.closest('[data-m]');if(!b)return;
  if(b.dataset.m==='play'){
    if(playing===el)return stopAudio();
    stopAudio();const u=await url(el.dataset.mid).catch(()=>null);if(!u)return note('ما لقيت ملف الصوت');
    player=new Audio(u);playing=el;b.textContent='⏸';player.onended=stopAudio;player.play().catch(()=>{stopAudio();note('ما قدرت أشغّل هذا الملف')});
  }
});
/* ---------- المؤقت: شعار قابل للسحب + نافذة الوقت ---------- */
let tgN=0;
function gem(){return '<span class="tg"><svg viewBox="0 0 40 40" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="23" r="12" class="tf0"/><path d="M16 6h8M20 6v5M30 11l2-2"/><path class="th" d="M20 23v-7"/></svg></span>'}
function tGo(el){wake();delete el.dataset.done;
  if(el.dataset.end){el.dataset.rem=Math.max(0,(el.dataset.end-Date.now())/1000);delete el.dataset.end}
  else{el.dataset.end=Date.now()+1000*(+(el.dataset.rem||el.dataset.sec));askNotif();keep()}
  changed()}
function tRe(el){delete el.dataset.end;delete el.dataset.rem;delete el.dataset.done;changed()}
const tmPop=mkEl('<div id="tmPop" hidden><button type="button" class="tc" aria-label="إغلاق">✕</button><div class="ts tl">⏳ مؤقت</div><div class="tn">00:00</div><div class="ts tf"></div><div class="tr"><button type="button" data-t="go" aria-label="تشغيل">▶</button><button type="button" data-t="re" aria-label="إعادة">↺</button><button type="button" data-t="rm" aria-label="حذف">🗑</button></div></div>');
body.appendChild(tmPop);
let tmEl=null;
const tLeft=el=>el.dataset.end?(el.dataset.end-Date.now())/1000:+(el.dataset.rem||el.dataset.sec);
function tmShow(){
  if(!tmEl||!tmEl.isConnected){tmPop.hidden=true;tmEl=null;return}
  const run=!!tmEl.dataset.end,dn=!!tmEl.dataset.done;
  tmPop.querySelector('.tn').textContent=fmtT(tLeft(tmEl));
  tmPop.querySelector('[data-t=go]').textContent=run?'⏸':'▶';
  tmPop.querySelector('.tl').textContent=dn?'⏰ انتهى الوقت':run?'⏳ شغّال':'⏳ متوقف';
  tmPop.querySelector('.tf').textContent='المدة: '+fmtT(+tmEl.dataset.sec);
}
function tmOpen(el){
  tmEl=el;tmPop.hidden=false;tmShow();
  const r=el.getBoundingClientRect(),w=tmPop.offsetWidth,h=tmPop.offsetHeight;
  const x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2));
  let y=r.bottom+10;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-10);
  tmPop.style.left=x+'px';tmPop.style.top=y+'px';
}
window.__tmOpen=el=>{if(tmEl===el&&!tmPop.hidden){tmPop.hidden=true;tmEl=null}else tmOpen(el)};
setInterval(()=>{if(!tmPop.hidden)tmShow()},250);
tmPop.addEventListener('click',e=>{
  e.stopPropagation();const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('tc')){tmPop.hidden=true;tmEl=null;return}
  if(!tmEl)return;
  const a=b.dataset.t;
  if(a==='go')tGo(tmEl);else if(a==='re')tRe(tmEl);
  else if(a==='rm'){
    if(!b.dataset.s){b.dataset.s=1;b.textContent='؟';setTimeout(()=>{delete b.dataset.s;b.textContent='🗑'},2500);return}
    tmEl.remove();tmEl=null;tmPop.hidden=true;changed();return;
  }
  tmShow();
});
document.addEventListener('pointerdown',e=>{if(tmPop.hidden)return;if(e.target.closest&&e.target.closest('#tmPop,.md[data-kind=timer]'))return;tmPop.hidden=true;tmEl=null},true);
// سحب الشعار وإفلاته بين الكلمات (مثل الترتيب) • ضغطة خفيفة تفتح الوقت
ed.addEventListener('pointerdown',e=>{
  const el=e.target.closest&&e.target.closest('.md[data-kind=timer]');
  if(!el||viewing()||e.button>0)return;
  e.preventDefault();e.stopPropagation();tDrag(el,e);
});
function tDrag(el,e){
  const x=e.clientX,y=e.clientY,br=el.getBoundingClientRect(),offX=x-br.left,offY=y-br.top;
  let g=null,ph=null,cx=x,cy=y,sc=0,armed=false;
  const okAt=r=>{if(!r||!ed.contains(r.startContainer))return false;const n=r.startContainer,q=n.nodeType===1?n:n.parentElement;return !!q&&!q.closest('.bx,.qx,.md,.xd,.chip,.sepx,.em,.dph,.tk,.dr,.gw')};
  const pos=()=>{let r=null;try{if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(cx,cy);else if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(cx,cy);if(p){r=document.createRange();r.setStart(p.offsetNode,p.offset);r.collapse(true)}}}catch(_){}return okAt(r)?r:null};
  const snap=r=>{const n=r.startContainer;if(n.nodeType!==3)return r;const t=n.data,o=r.startOffset,ws=c=>!c||/[\s\u200b]/.test(c);
    if(ws(t[o-1])||ws(t[o]))return r;
    let a=o,b2=o;while(a>0&&!ws(t[a-1]))a--;while(b2<t.length&&!ws(t[b2]))b2++;
    r.setStart(n,o-a<=b2-o?a:b2);r.collapse(true);return r};
  const place=()=>{let r=pos();if(!r||!ph)return;r=snap(r);ph.remove();r.insertNode(ph)};
  const lift=()=>{
    armed=true;if(navigator.vibrate)navigator.vibrate(25);
    getSelection().removeAllRanges();
    g=el.cloneNode(true);
    g.style.cssText='position:fixed;z-index:100008;pointer-events:none;margin:0;left:'+br.left+'px;top:'+br.top+'px;width:'+br.width+'px;height:'+br.height+'px;transform:scale(1.35);filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))';
    body.appendChild(g);
    ph=document.createElement('span');ph.className='dph';ph.contentEditable='false';
    ph.style.cssText='display:inline-block;width:34px;height:34px;margin:0 5px;vertical-align:middle;border-radius:50%;box-sizing:border-box';
    el.before(ph);el.style.display='none';
    tmPop.hidden=true;tmEl=null;
    sc=setInterval(()=>{const r=ed.getBoundingClientRect(),d=cy<r.top+45?-12:cy>r.bottom-45?12:0;if(d){const s0=ed.scrollTop;ed.scrollTop+=d;if(ed.scrollTop!==s0)place()}},30);
  };
  const ht=setTimeout(lift,320);
  const tmv=ev=>{if(armed&&ev.cancelable)ev.preventDefault()};
  const detach=()=>{clearTimeout(ht);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('touchmove',tmv,true)};
  const mv=ev=>{
    cx=ev.clientX;cy=ev.clientY;
    if(!armed){if(Math.hypot(cx-x,cy-y)>9)detach();return}
    g.style.left=(cx-offX)+'px';g.style.top=(cy-offY)+'px';place();
  };
  const up=ev=>{
    detach();
    if(!armed){if(ev.type==='pointerup')window.__tmOpen(el);return}
    clearInterval(sc);g.remove();el.style.removeProperty('display');if(!el.getAttribute('style'))el.removeAttribute('style');
    if(ev.type!=='pointerup'){ph.remove();return}
    ph.replaceWith(el);ed.normalize();changed();
  };
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  addEventListener('touchmove',tmv,{passive:false,capture:true});
}
ed.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.md[data-kind=timer]'))e.preventDefault()});
// في وضع التصفح: التشغيل مسموح
addEventListener('click',e=>{if(!viewing())return;const b=e.target.closest&&e.target.closest('.md [data-m]');if(b){e.stopImmediatePropagation();body.classList.remove('view');b.click();body.classList.add('view')}},true);
// مسح بزر الحذف من الكيبورد
ed.addEventListener('beforeinput',e=>{
  if(e.inputType!=='deleteContentBackward')return;
  const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return;
  const n=s.anchorNode,o=s.anchorOffset,z=/^​*$/;
  let p=null;if(n.nodeType===3){if(z.test(n.data.slice(0,o)))p=n.previousSibling}else p=n.childNodes[o-1];
  while(p&&p.nodeType===3&&z.test(p.data))p=p.previousSibling;
  if(p&&p.nodeType===1&&p.matches('.sepx,.md')){e.preventDefault();e.stopImmediatePropagation();p.remove();changed()}
},true);

/* ---------- نافذة الإضافة ---------- */
const pop=mkEl('<div id="adPop" hidden><div><span>➕ إضافة للورقة</span><button type="button" data-a="img">🖼 صورة</button><button type="button" data-a="audio">🎵 صوت من الجهاز</button><button type="button" data-a="rec">🎙 تسجيل بصوتي</button><span>⏱ مؤقت</span><div class="wh3"><div class="wk"><b>ساعات</b><div class="ww"><div class="wc" data-n="100"></div></div></div><i>:</i><div class="wk"><b>دقائق</b><div class="ww"><div class="wc" data-n="60"></div></div></div><i>:</i><div class="wk"><b>ثواني</b><div class="ww"><div class="wc" data-n="60"></div></div></div></div><button type="button" data-a="timer">▶ أضف المؤقت</button><button type="button" data-a="sep">〰️ الفواصل</button><button type="button" data-a="x">إغلاق</button></div></div>');
body.appendChild(pop);
/* عجلات المؤقت: ساعات • دقائق • ثواني */
const WH=50,WHEEL_HTML=pop.querySelector('.wh3').outerHTML;
function wheels(root,vals){
  const cs=[...root.querySelectorAll('.wc')];
  cs.forEach((c,k)=>{
    const n=+c.dataset.n,sp='<div class="sp"></div>';
    c.innerHTML=sp+Array.from({length:n},(_,i)=>'<div data-v="'+i+'">'+String(i).padStart(2,'0')+'</div>').join('')+sp;
    c.addEventListener('scroll',()=>{vals[k]=Math.max(0,Math.min(n-1,Math.round(c.scrollTop/WH)))});
    c.addEventListener('click',ev=>{const d=ev.target.closest('[data-v]');if(d)c.scrollTo({top:d.dataset.v*WH,behavior:'smooth'})});
  });
  return()=>setTimeout(()=>cs.forEach((c,k)=>{c.scrollTop=vals[k]*WH}),0);
}
const wv=[0,5,0],setWheels=wheels(pop,wv);
const mkTimer=sec=>mkEl('<span class="md" data-kind="timer" data-sec="'+sec+'" contenteditable="false"></span>');
/* نافذة تطلع لما تكتب «توقيت» ثم مسافة */
try{const gt=document.querySelector('#hlpBody .gt');if(gt)gt.insertAdjacentHTML('afterend','<div class="it">اكتب «توقيت» ثم مسافة: يطلع مؤقت تحدد وقته • اضغط عليه ليعرض الوقت • اضغط مطوّلاً ثم اسحبه لمكان ثاني</div>')}catch(_){}
const tv=[0,5,0],tp=mkEl('<div id="tpPop" hidden><div><span>⏱ حدّد الوقت</span>'+WHEEL_HTML+'<button type="button" data-a="ok">▶ أضف المؤقت</button><button type="button" data-a="x">إلغاء</button></div></div>');
body.appendChild(tp);
const setTp=wheels(tp,tv);let tpR=null;
tp.onclick=e=>{
  e.stopPropagation();
  if(e.target===tp)return tp.hidden=true;
  const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
  if(a==='x')return tp.hidden=true;
  const sec=tv[0]*3600+tv[1]*60+tv[2];if(!sec)return note('حدد وقت أكبر من صفر');
  tp.hidden=true;
  try{insertBlock(mkTimer(sec),tpR&&ed.contains(tpR.startContainer)?tpR:here())}catch(err){insertBlock(mkTimer(sec),here())}
};
ed.addEventListener('input',e=>{
  if(viewing()||e.inputType!=='insertText'||!e.data||!/\s$/.test(e.data))return;
  const s=getSelection();if(!s.rangeCount)return;
  const n=s.anchorNode,o=s.anchorOffset;
  if(!n||n.nodeType!==3||!ed.contains(n)||n.parentElement.closest('.bx,.qx'))return;
  const m=n.data.slice(0,o).match(/(?:^|[\s\u200b])((?:ال)?توقيت)\s$/);if(!m)return;
  const r=document.createRange();r.setStart(n,o-m[1].length-1);r.setEnd(n,o);r.deleteContents();r.collapse(true);
  s.removeAllRanges();s.addRange(r);last=r.cloneRange();tpR=r.cloneRange();
  tp.hidden=false;setTp();
});
const fi=document.createElement('input');fi.type='file';fi.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';body.appendChild(fi);
let kind='img';
pop.onclick=e=>{
  e.stopPropagation();
  if(e.target===pop)return pop.hidden=true;
  const a=e.target.dataset.a;if(!a)return;
  if(a==='rec'){pop.hidden=true;return startRec()}
  if(a==='img'||a==='audio'){kind=a;fi.accept=a==='img'?'image/*':'audio/*';fi.value='';fi.click();return}
  if(a==='timer'){const sec=wv[0]*3600+wv[1]*60+wv[2];if(!sec)return note('حدد وقت أكبر من صفر');pop.hidden=true;return insertBlock(mkTimer(sec),here())}
  pop.hidden=true;if(a==='sep')bar.hidden=false;
};
function shrink(file){
  return new Promise(ok=>{const u=URL.createObjectURL(file),i=new Image();
    i.onload=()=>{const k=Math.min(1,1280/Math.max(i.width,i.height));if(k===1&&file.size<600000){URL.revokeObjectURL(u);return ok(file)}
      const c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>ok(b||file),file.type==='image/png'?'image/png':'image/jpeg',.85)};
    i.onerror=()=>{URL.revokeObjectURL(u);ok(null)};i.src=u});
}
async function addMedia(k,blob,name){
  const id='m'+Date.now()+Math.floor(Math.random()*1e4);
  try{await save(id,blob)}catch(e){note('تنبيه: ما قدرت أحفظ الملف، راح يختفي إذا سكرت التطبيق')}
  const el=mkEl('<span class="md" contenteditable="false"></span>');el.dataset.kind=k;el.dataset.mid=id;el.dataset.name=name||'';
  insertBlock(el,here());
  try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
}
fi.onchange=async()=>{
  const f=fi.files[0];if(!f)return;pop.hidden=true;
  try{
    const blob=kind==='img'?await shrink(f):f;
    if(!blob)return note('الصورة ما انفتحت — جرّب صورة JPG أو PNG (صيغة HEIC ما تنفتح)');
    await addMedia(kind,blob,f.name);
  }catch(e){note('تعذّرت الإضافة: '+((e&&e.message)||e))}
};

/* ---------- تسجيل صوتي من المايك ---------- */
let recSt=null;
async function startRec(){
  if(recSt)return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder)return note('هذا المتصفح ما يدعم التسجيل الصوتي');
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return note('ما انسمح للمايك — فعّل إذن الميكروفون من إعدادات المتصفح')}
  const mt=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';
  let r;try{r=new MediaRecorder(st,mt?{mimeType:mt}:undefined)}catch(e){st.getTracks().forEach(t=>t.stop());return note('ما قدرت أبدأ التسجيل')}
  const ch=[];let cancel=false,t0=Date.now();
  const panel=mkEl('<div id="recBar"><span class="rdot"></span><b class="rt">00:00</b><button type="button" data-r="ok">⏹ إيقاف وحفظ</button><button type="button" data-r="no">✕</button></div>');
  body.appendChild(panel);
  const tick=setInterval(()=>{panel.querySelector('.rt').textContent=fmtT((Date.now()-t0)/1000)},250);
  r.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  r.onstop=async()=>{
    clearInterval(tick);panel.remove();st.getTracks().forEach(t=>t.stop());recSt=null;
    if(cancel)return;
    const blob=new Blob(ch,{type:r.mimeType||mt||'audio/webm'});
    if(!blob.size)return note('التسجيل طلع فاضي');
    const nm='تسجيل '+new Date().toLocaleTimeString('ar',{hour:'2-digit',minute:'2-digit'});
    addMedia('audio',blob,nm);
  };
  panel.onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();cancel=b.dataset.r==='no';if(r.state!=='inactive')r.stop()};
  recSt=r;r.start(1000);
}

/* ---------- زر الإضافة + وضع الكتابة ---------- */
const tb=document.getElementById('tb');
const ad=mkEl('<button id="adB" type="button">➕ إضافة</button>'),fw=mkEl('<button id="fwB" type="button">✍️ الكتابة</button>');
const mp=document.getElementById('menuPop');mp.prepend(fw,ad);
const szb=document.getElementById('szB');if(szb)mp.prepend(szb);
ad.onpointerdown=e=>e.preventDefault();
ad.onclick=()=>{if(viewing())return note('اطلع من وضع التصفح أولاً');pop.hidden=false;setWheels()};
const fx=mkEl('<button id="fwX" type="button" aria-label="خروج من وضع الكتابة">✕</button>');body.appendChild(fx);
function focusMode(on){
  body.classList.toggle('focusW',on);bar.hidden=true;pop.hidden=true;
  try{if(on){const p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(p)p.catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}
}
fw.onclick=()=>{if(viewing())document.getElementById('vwB').click();focusMode(true);ed.focus()};
fx.onclick=()=>focusMode(false);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&body.classList.contains('focusW'))body.classList.remove('focusW')});
// وضع الكتابة: لا أوامر ولا تحويل كلمات، بس كتابة
addEventListener('input',e=>{if(body.classList.contains('focusW')&&e.target.closest&&e.target.closest('#editor')&&!e.target.closest('.qx'))e.stopImmediatePropagation()},true);
})();
;
(()=>{
const B=document.body,R=Math.random;
const PENS=[['✒️','حبر'],['✏️','رصاص'],['🖍️','تظليل'],['🖌️','فرشاة'],['✨','سحري']];
const COLS=['#2b2f45','#c0392b','#1e6fd9','#1e8e5a','#8e44ad','#d68a00','#8a5a2b'];
const st={p:0,l:0,c:COLS[0],w:4,on:false,er:false,tool:'free',a:1,fill:false,snap:false};
const pc=p=>p==4?'#d3bc8e':st.c;
function seg(c,a,b,n,p,l,col,w){
 const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
 const ln=(x1,y1,x2,y2,lw,al)=>{c.globalAlpha=al==null?1:al;c.lineWidth=lw;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
 const dot=(x,y,r,al)=>{c.globalAlpha=al;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 const txt=(t,x,y,s)=>{c.globalAlpha=1;c.font=s+'px serif';c.textAlign='center';c.fillText(t,x,y)};
 c.strokeStyle=c.fillStyle=col;c.lineCap='round';c.shadowBlur=0;
 switch(p*5+l){
 case 0:ln(a.x,a.y,b.x,b.y,w*.5);break;
 case 1:ln(a.x,a.y,b.x,b.y,w*1.7);break;
 case 2:for(let s=-w;s<=w;s+=1.4)ln(a.x+s,a.y-s,b.x+s,b.y-s,1.3);break;
 case 3:ln(a.x,a.y,b.x,b.y,Math.max(.6,w*1.8-d*.15));break;
 case 4:for(const s of[-1,1])ln(a.x+nx*w*.8*s,a.y+ny*w*.8*s,b.x+nx*w*.8*s,b.y+ny*w*.8*s,w*.35);break;
 case 5:ln(a.x,a.y,b.x,b.y,w*.7,.85);break;
 case 6:for(let i=0;i<d*.8+3;i++){const t=R();dot(a.x+dx*t+(R()-.5)*w*2.2,a.y+dy*t+(R()-.5)*w*2.2,.7,.55)}break;
 case 7:ln(a.x,a.y,b.x,b.y,w*3.2,.13);break;
 case 8:if(n%14<8)ln(a.x,a.y,b.x,b.y,w*.8);break;
 case 9:if(n%8==0)dot(b.x,b.y,w*.7,1);break;
 case 15:c.shadowColor=col;c.shadowBlur=w;ln(a.x,a.y,b.x,b.y,w*1.6,.6);break;
 case 16:for(let i=0;i<d*1.2+4;i++){const t=R(),r=R()*w*2.6,g=R()*6.28;dot(a.x+dx*t+Math.cos(g)*r,a.y+dy*t+Math.sin(g)*r,.8,.6)}break;
 case 17:for(let j=-2;j<=2;j++)ln(a.x+nx*j*w*.5,a.y+ny*j*w*.5,b.x+nx*j*w*.5,b.y+ny*j*w*.5,w*.35,.75);break;
 case 18:c.shadowColor=col;c.shadowBlur=w*3;ln(a.x,a.y,b.x,b.y,w*.7);break;
 case 19:for(let i=0;i<3;i++)dot(b.x+(R()-.5)*w,b.y+(R()-.5)*w,w*(1+R()*1.5),.07);break;
 case 20:c.shadowColor='#ffe9a8';c.shadowBlur=8;ln(a.x,a.y,b.x,b.y,w*.9);c.strokeStyle='#fff6d2';ln(a.x,a.y,b.x,b.y,w*.35);break;
 case 21:c.shadowColor='#7de3ff';c.shadowBlur=12;c.strokeStyle='#7de3ff';ln(a.x,a.y,b.x,b.y,w*1.1,.9);c.strokeStyle='#fff';ln(a.x,a.y,b.x,b.y,w*.4);break;
 case 22:ln(a.x,a.y,b.x,b.y,w*.4,.8);if(n%5==0){c.fillStyle='#ffe9a8';c.shadowColor='#fff';c.shadowBlur=6;txt('✦',b.x+(R()-.5)*14,b.y+(R()-.5)*14,w*3+R()*8)}break;
 case 23:{const s1=Math.sin(n*.45)*w*1.2,s0=Math.sin((n-1)*.45)*w*1.2;c.strokeStyle='#c9a8ff';c.shadowColor='#c9a8ff';c.shadowBlur=6;ln(a.x+nx*s0,a.y+ny*s0,b.x+nx*s1,b.y+ny*s1,w*.5)}break;
 case 24:if(n%7==0){c.shadowColor='#ffe9a8';c.shadowBlur=6;txt(n%14?'◆':'✦',b.x,b.y+w,w*3)}break;
 }
 c.globalAlpha=1;c.shadowBlur=0;
}
function hl(c,pts,l,col,w){
 c.save();c.lineCap=l==2?'square':'round';c.lineJoin='round';c.strokeStyle=col;c.globalAlpha=.35;
 c.lineWidth=[w*3.5,w*1.6,w*3,w*3,w*3][l];
 if(l==3)c.setLineDash([w*4,w*2.5]);
 if(l==4){const g=c.createLinearGradient(pts[0].x,pts[0].y,pts[pts.length-1].x+1,pts[pts.length-1].y+1);g.addColorStop(0,col);g.addColorStop(1,'#ffd54f');c.strokeStyle=g}
 c.beginPath();c.moveTo(pts[0].x,pts[0].y);pts.forEach(q=>c.lineTo(q.x,q.y));c.stroke();c.restore();
}
function prev(p,l){
 const c=document.createElement('canvas');c.width=240;c.height=80;const x=c.getContext('2d');x.scale(2,2);
 const pts=[];for(let i=0;i<=40;i++)pts.push({x:10+i*2.5,y:20+Math.sin(i*.35)*8});
 if(p==2)hl(x,pts,l,pc(p),3.2);else for(let i=1;i<pts.length;i++)seg(x,pts[i-1],pts[i],i,p,l,pc(p),3.2);
 return c;
}
// ----- اللوحة فوق الورقة (طبقات) -----
const mkC=()=>{const c=document.createElement('canvas');c.className='brL';return c};
const live=document.createElement('canvas');live.id='brLive';
const base=mkC();paper.appendChild(base);paper.appendChild(live);
const lx=live.getContext('2d'),D=Math.min(devicePixelRatio||1,2),MAXL=6;
let nid=1,layers=[{id:1,cv:base,cx:base.getContext('2d'),o:1,v:true,u:'',empty:true}],act=0,fw=0,fh=0;
let hist=[],idx=-1,curImg=null,tm=0,applying=false,pend=false,gest=null,tok=0,loading=false;
const clr=c=>{c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.restore()};
const apply=l=>{l.cv.style.opacity=l.o;l.cv.style.visibility=l.v?'visible':'hidden'};
const order=()=>layers.forEach(l=>paper.insertBefore(l.cv,live));
function mkLayer(id){const c=mkC();c.width=fw*D;c.height=fh*D;const x=c.getContext('2d');x.setTransform(D,0,0,D,0,0);paper.insertBefore(c,live);if(id&&id>nid)nid=id;return{id:id||++nid,cv:c,cx:x,o:1,v:true,u:'',empty:true}}
function fit(){
 const w=paper.clientWidth,h=paper.clientHeight;if(!w||!h||(fw==w&&fh==h))return;
 for(const c of [...layers.map(l=>l.cv),live]){
  let old=null;if(c.width&&c!==live){old=document.createElement('canvas');old.width=c.width;old.height=c.height;old.getContext('2d').drawImage(c,0,0)}
  c.width=w*D;c.height=h*D;const x=c.getContext('2d');x.setTransform(D,0,0,D,0,0);
  if(old)x.drawImage(old,0,0,old.width/D,old.height/D);
 }
 fw=w;fh=h;
}
const save=l=>{try{l.u=l.empty?'':l.cv.toDataURL('image/png')}catch(e){}};
const snap=l=>l.empty?null:l.cx.getImageData(0,0,l.cv.width,l.cv.height);
function snapState(ch){
 const pv=new Map((curImg?curImg.L:[]).map(x=>[x.id,x]));
 return{a:act,L:layers.map(l=>{const p=pv.get(l.id);const d=(ch===true||(ch&&ch.has(l.id)))?snap(l):(p?p.d:null);return{id:l.id,d,o:l.o,v:l.v}})};
}
function applyState(s){
 if(!s){while(layers.length>1)layers.pop().cv.remove();const b=layers[0];clr(b.cx);b.o=1;b.v=true;b.empty=true;b.u='';act=0;apply(b);order();renderLayers();return}
 const od=new Map(layers.map(l=>[l.id,l])),nl=[];
 s.L.forEach(x=>{let l=od.get(x.id);if(l)od.delete(x.id);else l=mkLayer(x.id);l.o=x.o;l.v=x.v;clr(l.cx);if(x.d){l.cx.putImageData(x.d,0,0);l.empty=false}else l.empty=true;apply(l);nl.push(l)});
 od.forEach(l=>l.cv.remove());
 layers.length=0;layers.push(...nl);act=Math.min(s.a||0,layers.length-1);order();layers.forEach(save);renderLayers();
}
function cap(){return{h:clean(editor.innerHTML),g:clean(gl.innerHTML),i:curImg}}
function upd(){if(window.gpStep)return;const u=idx>0||pend,r=!pend&&idx<hist.length-1;for(const[id,v]of[['brUn',u],['brUm',u],['brRe',r],['brRm',r]]){const x=document.getElementById(id);if(x)x.disabled=!v}}
function commitDraw(ch){curImg=snapState(ch);push();dispatchEvent(new Event('brchange'))}
function push(){clearTimeout(tm);pend=false;const s=cap(),l=hist[idx];if(!(l&&l.h==s.h&&l.g==s.g&&l.i==s.i)){hist.length=idx+1;hist.push(s);if(hist.length>40)hist.shift();idx=hist.length-1}upd()}
function go(d){clearTimeout(tm);push();const j=idx+d;if(j<0||j>=hist.length)return;const s=hist[j];applying=true;idx=j;editor.innerHTML=s.h;gl.innerHTML=s.g;if(s.i!==curImg){applyState(s.i);curImg=s.i}mo.takeRecords();applying=false;upd()}
const un=()=>window.gpStep?gpStep(-1):go(-1),re=()=>window.gpStep?gpStep(1):go(1);
const O={childList:true,subtree:true,characterData:true,attributes:true};
const mo=new MutationObserver(()=>{if(applying)return;pend=true;upd();clearTimeout(tm);tm=setTimeout(push,500)});mo.observe(editor,O);mo.observe(gl,O);
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey){const k=e.key.toLowerCase();if(k=='z'){e.preventDefault();e.shiftKey?re():un()}else if(k=='y'){e.preventDefault();re()}}},true);
window.brGet=()=>{if(layers.length==1&&layers[0].o==1&&layers[0].v)return layers[0].u||'';return 'L2:'+JSON.stringify({a:act,l:layers.map(x=>({u:x.u||'',o:x.o,v:x.v}))})};
const loadImg=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
window.brSet=u=>{
 const my=++tok;fit();
 while(layers.length>1)layers.pop().cv.remove();
 let spec=null;if(u&&u.slice(0,3)=='L2:'){try{spec=JSON.parse(u.slice(3))}catch(e){}}
 if(!spec)spec={a:0,l:[{u:u||'',o:1,v:true}]};
 const ls=Array.isArray(spec.l)&&spec.l.length?spec.l.slice(0,MAXL):[{u:'',o:1,v:true}];
 hist=[];idx=-1;curImg=null;loading=ls.some(x=>x.u);
 const b=layers[0];clr(b.cx);
 ls.forEach((x,i)=>{const l=i?mkLayer():b;l.o=typeof x.o=='number'?Math.min(1,Math.max(0,x.o)):1;l.v=x.v!==false;l.u=x.u||'';l.empty=!l.u;apply(l);if(i)layers.push(l)});
 act=Math.min(Math.max(0,spec.a|0),layers.length-1);order();renderLayers();
 if(!ls.some(x=>x.u)){loading=false;push();dispatchEvent(new Event('brload'));return}
 Promise.all(ls.map(x=>x.u?loadImg(x.u):null)).then(imgs=>{if(my!==tok)return;imgs.forEach((im,i)=>{if(im){const l=layers[i];clr(l.cx);l.cx.drawImage(im,0,0,im.width/D,im.height/D)}});loading=false;curImg=snapState(true);hist=[];idx=-1;push();dispatchEvent(new Event('brload'))});
};
new ResizeObserver(fit).observe(paper);fit();
const xy=e=>{const r=live.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const clrLive=()=>clr(lx);
// ----- الأشكال -----
function shp(c,t,a,b,o){
 let x0=a.x,y0=a.y,x1=b.x,y1=b.y;
 if(o.snap){
  if(t=='line'||t=='arrow'){const st15=Math.PI/12,ang=Math.round(Math.atan2(y1-y0,x1-x0)/st15)*st15,d=Math.hypot(x1-x0,y1-y0);x1=x0+Math.cos(ang)*d;y1=y0+Math.sin(ang)*d}
  else if(t!='circle'){const m=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));x1=x0+(x1<x0?-m:m);y1=y0+(y1<y0?-m:m)}
 }
 c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=c.fillStyle=o.col;c.lineWidth=o.w;
 if(o.p==4){c.shadowColor='#ffe9a8';c.shadowBlur=8}
 const l=Math.min(x0,x1),r=Math.max(x0,x1),tp=Math.min(y0,y1),bt=Math.max(y0,y1),mx=(x0+x1)/2,my=(y0+y1)/2,rx=Math.abs(x1-x0)/2,ry=Math.abs(y1-y0)/2;
 c.beginPath();
 switch(t){
  case 'line':c.moveTo(x0,y0);c.lineTo(x1,y1);break;
  case 'arrow':{const ang=Math.atan2(y1-y0,x1-x0),h=Math.max(10,o.w*3.2);c.moveTo(x0,y0);c.lineTo(x1,y1);c.moveTo(x1,y1);c.lineTo(x1-h*Math.cos(ang-.45),y1-h*Math.sin(ang-.45));c.moveTo(x1,y1);c.lineTo(x1-h*Math.cos(ang+.45),y1-h*Math.sin(ang+.45));break}
  case 'circle':c.arc(x0,y0,Math.hypot(x1-x0,y1-y0),0,7);break;
  case 'oval':c.ellipse(mx,my,Math.max(rx,.5),Math.max(ry,.5),0,0,7);break;
  case 'rect':c.rect(l,tp,r-l,bt-tp);break;
  case 'tri':c.moveTo(mx,tp);c.lineTo(r,bt);c.lineTo(l,bt);c.closePath();break;
  case 'dia':c.moveTo(mx,tp);c.lineTo(r,my);c.lineTo(mx,bt);c.lineTo(l,my);c.closePath();break;
  case 'hex':for(let i=0;i<6;i++){const g=Math.PI/3*i-Math.PI/2,x=mx+Math.cos(g)*rx,y=my+Math.sin(g)*ry;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();break;
  case 'star':for(let i=0;i<10;i++){const g=Math.PI/5*i-Math.PI/2,k=i%2?.42:1,x=mx+Math.cos(g)*rx*k,y=my+Math.sin(g)*ry*k;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();break;
  case 'heart':{const w=r-l,h=bt-tp;c.moveTo(mx,tp+h*.28);c.bezierCurveTo(mx,tp,l,tp,l,tp+h*.3);c.bezierCurveTo(l,tp+h*.6,mx,tp+h*.78,mx,bt);c.bezierCurveTo(mx,tp+h*.78,r,tp+h*.6,r,tp+h*.3);c.bezierCurveTo(r,tp,mx,tp,mx,tp+h*.28);c.closePath();break}
 }
 if(o.fill&&t!='line'&&t!='arrow')c.fill();
 c.stroke();c.restore();
}
const PW=[.8,.6,3,1.4,.9];
const shapeOpts=()=>({col:pc(st.p),w:Math.max(1.2,st.w*PW[st.p]),fill:st.fill,snap:st.snap,p:st.p});
// ----- الرسم -----
function paint(){
 const g=gest,n=g.pts.length-1,L=g.L;
 if(g.er){const c=L.cx;c.save();c.globalCompositeOperation='destination-out';c.lineCap='round';c.lineWidth=st.w*3;c.beginPath();c.moveTo(g.pts[n-1].x,g.pts[n-1].y);c.lineTo(g.pts[n].x,g.pts[n].y);c.stroke();c.restore();return}
 if(g.tool=='free'){if(st.p==2){clrLive();hl(lx,g.pts,st.l,st.c,st.w)}else seg(lx,g.pts[n-1],g.pts[n],n,st.p,st.l,pc(st.p),st.w)}
 else{clrLive();shp(lx,g.tool,g.pts[0],g.pts[n],shapeOpts())}
}
live.addEventListener('pointerdown',e=>{
 if(!st.on||gest)return;e.preventDefault();live.setPointerCapture(e.pointerId);fit();
 const L=layers[act];if(!L.v){L.v=true;apply(L);renderLayers()}
 const q=xy(e);
 gest={L,er:st.er,tool:st.tool,pts:[q,{x:q.x+.1,y:q.y}]};
 live.style.opacity=gest.er?1:(gest.tool=='free'?st.a:st.a*(st.p==2?.4:1));
 paint();
});
live.addEventListener('pointermove',e=>{
 if(!gest)return;e.preventDefault();const q=xy(e);
 if(gest.er||gest.tool=='free')gest.pts.push(q);else gest.pts=[gest.pts[0],q];
 paint();
});
const end=()=>{
 if(!gest)return;const g=gest;gest=null;const L=g.L;
 if(!g.er){
  const a=g.pts[0],b=g.pts[g.pts.length-1];
  if(g.tool!='free'&&Math.hypot(b.x-a.x,b.y-a.y)<3){clrLive();live.style.opacity=1;return}
  L.cx.save();L.cx.setTransform(1,0,0,1,0,0);L.cx.globalAlpha=+live.style.opacity||1;L.cx.drawImage(live,0,0);L.cx.restore();
  clrLive();live.style.opacity=1;
 }
 L.empty=false;save(L);commitDraw(new Set([L.id]));
};
live.addEventListener('pointerup',end);live.addEventListener('pointercancel',end);
// ----- لوحة الاختيار -----
const SHAPES=[['free','〰','حر'],['line','╱','مسطرة'],['arrow','➜','سهم'],['circle','○','دائرة'],['oval','⬭','بيضاوي'],['rect','▢','مربع'],['tri','△','مثلث'],['dia','◇','معيّن'],['hex','⬡','سداسي'],['star','☆','نجمة'],['heart','♡','قلب']];
const pop=document.createElement('div');pop.id='brPop';pop.hidden=true;
pop.innerHTML='<div class="bh"><b>◆ الفرشاة ◆</b><span class="bhb"><button data-a="s" aria-label="إعدادات الفرشاة" title="إعدادات الفرشاة">⚙️</button><button data-a="x" aria-label="إغلاق">✕</button></span></div>'
+'<div class="bs" hidden><div class="bt">🔷 الأشكال والأدوات</div><div class="bsh"></div><div class="btg"><button data-t="fill">▣ تعبئة الشكل</button><button data-t="snap">🧲 محاذاة</button></div>'
+'<div class="bt"><span>🌫️ شفافية الفرشاة</span><em class="bav">100%</em></div><input class="bao" data-k="a" type="range" min="10" max="100" step="5" value="100" aria-label="شفافية الفرشاة">'
+'<div class="bt"><span>🗂️ الطبقات</span><button class="bad" data-ly="add">＋ طبقة</button></div><div class="blr"></div></div>'
+'<div class="bp"></div><div class="bl"></div><div class="bc"></div><div class="bf"><button data-a="e">🧽 ممحاة</button><button data-a="u">↶ تراجع</button><button data-a="c">🗑 مسح الرسم</button><button data-a="w">✍️ كتابة</button></div>';
B.appendChild(pop);
const bp=pop.querySelector('.bp'),bl=pop.querySelector('.bl'),bc=pop.querySelector('.bc'),bs=pop.querySelector('.bs'),bsh=pop.querySelector('.bsh'),blr=pop.querySelector('.blr'),bao=pop.querySelector('.bao'),bav=pop.querySelector('.bav'),gear=pop.querySelector('[data-a=s]'),addB=pop.querySelector('[data-ly=add]');
function renderLayers(){
 if(typeof blr==='undefined'||!blr)return;
 blr.innerHTML='';
 for(let i=layers.length-1;i>=0;i--){
  const l=layers[i],r=document.createElement('div');r.className='lr'+(i==act?' on':'');
  r.innerHTML=`<button data-ly="vis" data-i="${i}" aria-label="إظهار/إخفاء">${l.v?'👁':'🚫'}</button><button class="ln" data-ly="sel" data-i="${i}">طبقة ${i+1}</button><input type="range" min="0" max="100" value="${Math.round(l.o*100)}" data-k="lo" data-i="${i}" aria-label="شفافية الطبقة"><button data-ly="up" data-i="${i}" ${i==layers.length-1?'disabled':''} aria-label="فوق">▲</button><button data-ly="dn" data-i="${i}" ${i==0?'disabled':''} aria-label="تحت">▼</button><button data-ly="del" data-i="${i}" ${layers.length==1?'disabled':''} aria-label="حذف">🗑</button>`;
  blr.appendChild(r);
 }
 addB.disabled=layers.length>=MAXL;
}
function render(){
 bp.innerHTML=PENS.map((p,i)=>`<button data-p="${i}" class="${i==st.p?'on':''}"><i>${p[0]}</i>${p[1]}</button>`).join('');
 bl.textContent='';
 for(let l=0;l<5;l++){const b=document.createElement('button');b.dataset.l=l;b.className=st.on&&!st.er&&st.tool=='free'&&l==st.l?'on':'';b.setAttribute('aria-label','خط '+(l+1));b.appendChild(prev(st.p,l));bl.appendChild(b)}
 bc.innerHTML=st.p==4?'<span style="font-size:12px;opacity:.8">✨ ألوان القلم السحري ثابتة</span>':COLS.map(c=>`<button data-c="${c}" class="${c==st.c?'on':''}" style="background:${c}"></button>`).join('')+'<input type="range" min="2" max="14" value="'+st.w+'" aria-label="السماكة">';
 pop.querySelector('[data-a=e]').classList.toggle('on',st.on&&st.er);
 bsh.innerHTML=SHAPES.map(s=>`<button data-sh="${s[0]}" class="${st.on&&!st.er&&st.tool==s[0]?'on':''}"><i>${s[1]}</i>${s[2]}</button>`).join('');
 pop.querySelector('[data-t=fill]').classList.toggle('on',st.fill);pop.querySelector('[data-t=snap]').classList.toggle('on',st.snap);
 bao.value=Math.round(st.a*100);bav.textContent=Math.round(st.a*100)+'%';
 renderLayers();
}
bc.addEventListener('input',e=>{if(e.target.type=='range'){st.w=+e.target.value;bl.querySelectorAll('canvas').forEach((c,l)=>c.replaceWith(prev(st.p,l)))}});
pop.addEventListener('input',e=>{
 const k=e.target.dataset&&e.target.dataset.k;if(!k)return;
 if(k=='a'){st.a=Math.max(.1,+e.target.value/100);bav.textContent=Math.round(st.a*100)+'%'}
 else if(k=='lo'){const l=layers[+e.target.dataset.i];if(l){l.o=+e.target.value/100;apply(l)}}
});
pop.addEventListener('change',e=>{
 if(e.target.dataset&&e.target.dataset.k=='lo')commitDraw(new Set())
});
function layerAct(a,i){
 const flash=t=>{const o=addB.textContent;addB.textContent=t;setTimeout(()=>{addB.textContent=o},1400)};
 if(a=='add'){if(layers.length>=MAXL)return flash('الحد الأقصى '+MAXL);const l=mkLayer();layers.splice(act+1,0,l);act++;order()}
 else if(a=='sel'){act=i;renderLayers();return}
 else if(a=='vis'){layers[i].v=!layers[i].v;apply(layers[i])}
 else if(a=='up'||a=='dn'){const j=a=='up'?i+1:i-1;if(j<0||j>=layers.length)return;[layers[i],layers[j]]=[layers[j],layers[i]];if(act==i)act=j;else if(act==j)act=i;order()}
 else if(a=='del'){if(layers.length<2)return;layers.splice(i,1)[0].cv.remove();if(i<act)act--;if(act>=layers.length)act=layers.length-1}
 commitDraw(new Set());renderLayers();
}
let sure=0;
const startDraw=()=>{st.on=true;B.classList.add('brOn');if(document.activeElement)document.activeElement.blur();pop.hidden=true};
pop.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.sh){st.tool=d.sh;st.er=false;startDraw()}
 else if(d.t){st[d.t]=!st[d.t];b.classList.toggle('on',st[d.t])}
 else if(d.ly)layerAct(d.ly,+d.i)
 else if(d.a=='s'){bs.hidden=!bs.hidden;gear.classList.toggle('on',!bs.hidden);if(!bs.hidden)render()}
 else if(d.p!=null){st.p=+d.p;render()}
 else if(d.c){st.c=d.c;render()}
 else if(d.l!=null){st.l=+d.l;st.tool='free';st.er=false;startDraw()}
 else if(d.a=='e'){st.er=true;startDraw()}
 else if(d.a=='x')pop.hidden=true;
 else if(d.a=='w'){st.on=false;B.classList.remove('brOn');pop.hidden=true;editor.focus()}
 else if(d.a=='u')un();
 else if(d.a=='c'){
  if(!sure){sure=1;b.classList.add('sure');b.textContent='متأكد؟';setTimeout(()=>{sure=0;b.classList.remove('sure');b.textContent='🗑 مسح الرسم'},2500)}
  else{sure=0;b.classList.remove('sure');b.textContent='🗑 مسح الرسم';const L=layers[act];clr(L.cx);L.empty=true;save(L);commitDraw(new Set())}
 }
});
const open=()=>{if(pop.hidden){bs.hidden=true;gear.classList.remove('on')}render();pop.hidden=!pop.hidden};
const btn=document.createElement('button');btn.id='brBtn';btn.type='button';btn.textContent='🖌️ الفرشاة';
const mpop=document.getElementById('menuPop');mpop.insertBefore(btn,document.getElementById('lvBtn'));btn.onclick=open;
for(const[id,t,f]of[['brUm','↶ تراجع',un],['brRm','↷ تقديم',re]]){const x=document.createElement('button');x.id=id;x.type='button';x.textContent=t;x.onclick=f;mpop.insertBefore(x,document.getElementById('lvBtn'))}
const mini=document.createElement('button');mini.id='brMini';mini.type='button';mini.textContent='🖌️';mini.setAttribute('aria-label','الفرشاة');
mini.onclick=open;B.appendChild(mini);
for(const[id,t,f,l]of[['brUn','↶',un,'تراجع'],['brRe','↷',re,'تقديم']]){const x=document.createElement('button');x.id=id;x.type='button';x.textContent=t;x.setAttribute('aria-label',l);x.onclick=f;B.appendChild(x)}
upd();
document.addEventListener('pointerdown',e=>{if(!pop.hidden&&!e.target.closest('#brPop,#brBtn,#brMini,#menuBtn'))pop.hidden=true},true);
window.brSnap=()=>loading?'loading':curImg;
window.brRestore=s=>{if(s==='loading'||s===undefined)return;applyState(s);curImg=s};
try{brSet(papers[cur].dr)}catch(e){}
if(window.gpBtns)gpBtns();
})();
;
(()=>{
const B=document.body,K='goldenPaper.bg',KC='goldenPaper.pc',NM=['سادة','مسطّرة','مربعات','منقّطة','كورنيل'];
const CL=[['ذهبي','#f1e9d4'],['أبيض','#ffffff'],['أصفر','#fff4a8'],['سيبيا','#ecd9b0'],['رمادي','#eceff1'],['داكن','#1f232e']];
const rd=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:(+v||0)}catch(e){return d}};
let bg=rd(K,1),pc=rd(KC,0);
const pop=document.createElement('div');pop.id='bgPop';pop.hidden=true;
pop.innerHTML='<div class="bh"><b>◆ الخلفية ◆</b><button type="button" aria-label="إغلاق">✕</button></div><div class="lb">لون الورقة</div><div class="gr c6">'+CL.map((c,i)=>`<button type="button" data-c="${i}"><span class="sw" style="background:${c[1]}"></span>${c[0]}</button>`).join('')+'</div><div class="lb">النمط</div><div class="gr c5">'+NM.map((n,i)=>`<button type="button" data-i="${i}"><span class="bgc pb${i}"></span>${n}</button>`).join('')+'</div>';
B.appendChild(pop);
function apply(){
 for(let i=0;i<6;i++)B.classList.remove('pc'+i);for(let i=0;i<5;i++)B.classList.remove('pb'+i);
 B.classList.add('pc'+pc,'pb'+bg);
 pop.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',+b.dataset.c==pc));
 pop.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('on',+b.dataset.i==bg));
}
apply();
pop.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.c!=null){pc=+b.dataset.c;try{localStorage.setItem(KC,pc)}catch(x){}apply();return}
 if(b.dataset.i!=null){bg=+b.dataset.i;try{localStorage.setItem(K,bg)}catch(x){}apply();return}
 pop.hidden=true;
});
const btn=document.createElement('button');btn.id='bgBtn';btn.type='button';btn.textContent='🎨 الخلفية';
btn.onclick=()=>{const bp=document.getElementById('brPop');if(bp)bp.hidden=true;pop.hidden=!pop.hidden};
document.getElementById('menuPop').insertBefore(btn,document.getElementById('lvBtn'));
document.addEventListener('pointerdown',e=>{if(!pop.hidden&&!e.target.closest('#bgPop,#bgBtn,#menuBtn'))pop.hidden=true},true);
})();
;
(()=>{
const ed=document.getElementById('editor'),B=document.body;let T=null,D=null;
const css=document.createElement('style');
css.textContent='.md[data-kind=img],.md[data-kind=img] img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}#imG{position:fixed;z-index:100020;pointer-events:none;opacity:.88;transform:translate(-50%,-60%) scale(1.05);border:2px solid #d3bc8e;border-radius:8px;background:#fff;filter:drop-shadow(0 8px 14px rgba(0,0,0,.5))}#imG img{display:block;max-width:55vw;max-height:35vh}#imL{position:fixed;z-index:100019;width:3px;border-radius:2px;background:#7de3ff;box-shadow:0 0 8px #7de3ff;pointer-events:none;display:none}';
document.head.appendChild(css);
const line=document.createElement('div');line.id='imL';B.appendChild(line);
const cr=(x,y)=>{if(document.caretRangeFromPoint)return document.caretRangeFromPoint(x,y);const p=document.caretPositionFromPoint&&document.caretPositionFromPoint(x,y);if(!p)return null;const r=document.createRange();r.setStart(p.offsetNode,p.offset);r.collapse(true);return r};
function spot(x,y,el){
 let r=cr(x,y);if(!r||!ed.contains(r.startContainer))return null;
 const n=r.startContainer,host=n.nodeType==1?n:n.parentElement;
 if(el.contains(n))return null;
 const md=host.closest('.md');
 if(md&&ed.contains(md)){
  if(md===el)return null;
  const b=md.getBoundingClientRect(),rtl=getComputedStyle(ed).direction=='rtl',first=rtl?x>b.left+b.width/2:x<b.left+b.width/2;
  r=document.createRange();r.selectNode(md);r.collapse(first);
  return{r,x:first==rtl?b.right:b.left,y:b.top,h:b.height};
 }
 const rc=r.getClientRects()[0];
 return{r,x:rc?rc.left:0,y:rc?rc.top:0,h:rc?rc.height:0};
}
function start(el,x,y){
 if(!T)return;T=null;D={el,s:null};
 try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}
 const g=document.createElement('div');g.id='imG';const im=el.querySelector('img');if(im)g.appendChild(im.cloneNode());
 B.appendChild(g);D.g=g;el.style.opacity='.35';
 if(document.activeElement)document.activeElement.blur();
 const s=getSelection();if(s)s.removeAllRanges();
 move(x,y);
}
function move(x,y){
 D.g.style.left=x+'px';D.g.style.top=y+'px';
 D.s=spot(x,y,D.el);
 if(D.s&&D.s.h){line.style.display='block';line.style.left=D.s.x-1.5+'px';line.style.top=D.s.y+'px';line.style.height=D.s.h+'px'}else line.style.display='none';
}
function stop(drop){
 if(T){clearTimeout(T.t);T=null}
 if(!D)return;
 const d=D;D=null;d.g.remove();line.style.display='none';d.el.style.opacity='';
 if(drop&&d.s){d.s.r.insertNode(d.el)}
 window.__imSup=Date.now();
}
ed.addEventListener('pointerdown',e=>{
 if(e.button>0||e.target.closest('.mx')||B.classList.contains('view'))return;
 const el=e.target.closest('.md[data-kind=img]');if(!el||!ed.contains(el))return;
 T={x:e.clientX,y:e.clientY,t:setTimeout(()=>start(el,T?T.x:e.clientX,T?T.y:e.clientY),450)};
});
document.addEventListener('pointermove',e=>{
 if(D){e.preventDefault();move(e.clientX,e.clientY);return}
 if(T&&Math.hypot(e.clientX-T.x,e.clientY-T.y)>10){clearTimeout(T.t);T=null}
});
document.addEventListener('pointerup',()=>stop(true));
document.addEventListener('pointercancel',()=>stop(false));
document.addEventListener('touchmove',e=>{if(D&&e.cancelable)e.preventDefault()},{passive:false});
ed.addEventListener('contextmenu',e=>{if(e.target.closest('.md[data-kind=img]'))e.preventDefault()});
ed.addEventListener('click',e=>{if(Date.now()-(window.__imSup||0)<500){e.stopPropagation();e.preventDefault()}},true);
})();
;
(function(){
const K='goldenPaper.fs',menu=document.getElementById('menuPop');
if(!menu)return;
const b=document.createElement('button');b.id='fsBtn';b.type='button';
let viaApi=false;
const on=()=>document.body.classList.contains('fs');
function set(v,api){
  document.body.classList.toggle('fs',v);
  b.textContent=v?'🗗 تصغير الصفحة':'⛶ توسيع الصفحة';
  try{localStorage.setItem(K,v?'1':'0')}catch(_){}
  if(v&&api){try{const p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(p&&p.then)p.then(()=>{viaApi=true},()=>{})}catch(_){}}
  if(!v&&document.fullscreenElement){try{document.exitFullscreen()}catch(_){}}
}
b.onclick=()=>set(!on(),true);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&viaApi){viaApi=false;if(on())set(false,false)}});
menu.insertBefore(b,document.getElementById('helpBtn')||null);
let v=false;try{v=localStorage.getItem(K)==='1'}catch(_){}
set(v,false);
})();
;
try{const gt=document.querySelector('#hlpBody .gt');if(gt)gt.insertAdjacentHTML('afterend','<div class="it">القائمة ← 🖌️ الفرشاة: ارسم على الورقة بالأقلام والخطوط • ⚙️ داخل الفرشاة: أشكال ومسطرة وطبقات وشفافية • ⛶ توسيع الصفحة: تملأ الورقة الشاشة وتصير الأزرار أصغر وشفافة</div>')}catch(_){}
;
(function(){
const ed=document.getElementById('editor'),pp=document.getElementById('paper'),mp=document.getElementById('menuPop');
if(!ed||!pp||!mp||typeof papers==='undefined')return;
const g=id=>document.getElementById(id),E=t=>document.createElement(t);
const txtOf=i=>{if(i===cur)return ed.innerText.replace(/\u200b/g,'');const d=new DOMParser().parseFromString('<div>'+(papers[i].html||'').replace(/<br\s*\/?>/gi,'\n')+'</div>','text/html').body;return(d.textContent||'').replace(/\u200b/g,'')};
const ttl=()=>(papers[cur]&&papers[cur].title)||'ورقة';
function toast(m){const t=E('div');t.className='gtT';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2300)}
function dl(name,text,mime){const a=E('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:(mime||'text/plain')+';charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
const ov=E('div');ov.id='gtOv';
ov.innerHTML='<div id="gtBox"><h2><span>🧰 أدوات الكتابة</span><button type="button" data-a="x">✕</button></h2>'+
'<h3>🔍 بحث في كل الأوراق</h3><input id="gtQ" type="text" placeholder="اكتب كلمة…"><div id="gtRes"></div>'+
'<h3>✍️ تنسيق وإملاء</h3><div class="r"><button type="button" data-a="b"><b>عريض</b></button><button type="button" data-a="i"><i>مائل</i></button><button type="button" data-a="u"><u>خط تحته</u></button><button type="button" data-a="mic" id="gtMic">🎤 إملاء بالصوت</button></div><div class="n">حدد الكلام أول ثم اختر التنسيق</div>'+
'<h3>📤 تصدير الورقة الحالية</h3><div class="r"><button type="button" data-a="txt">📄 ملف نص</button><button type="button" data-a="copy">📋 نسخ</button><button type="button" data-a="share">📤 مشاركة</button><button type="button" data-a="pdf">🖨 PDF / طباعة</button><button type="button" data-a="all">📚 كل الأوراق</button></div>'+
'<h3>💾 نسخة احتياطية</h3><div class="r"><button type="button" data-a="bak">⬇ حفظ نسخة</button><button type="button" data-a="res">⬆ استرجاع نسخة</button></div><div id="gtRs" class="r" style="margin-top:6px" hidden><button type="button" data-a="doit">⚠️ تأكيد: يستبدل كل شي الحين</button></div><div class="n">النسخة تشمل الأوراق والإعدادات. الصور والأصوات ما تدخل فيها.</div>'+
'<h3>🔢 عدّاد الكلمات</h3><div class="r"><button type="button" data-a="cnt" id="gtCntB">إظهار العدّاد</button></div><h3>🎯 هدف الكتابة (عدد كلمات للورقة)</h3><div class="r" style="flex-wrap:nowrap"><input id="gtGoal" type="text" inputmode="numeric" placeholder="مثلًا 200"><button type="button" data-a="goal">حفظ</button></div></div>';
document.body.appendChild(ov);
const pr=E('div');pr.id='gtPrint';document.body.appendChild(pr);
const fi=E('input');fi.type='file';fi.accept='.json,application/json';fi.style.cssText='position:fixed;left:-9999px;opacity:0';document.body.appendChild(fi);
const cnt=E('button');cnt.id='gtCnt';cnt.type='button';pp.appendChild(cnt);
let goal=0,hit=true,rec=null,saved=null,pend=null,ut=0;
const cb=()=>document.body.classList.contains('gtc');
function setCnt(v){document.body.classList.toggle('gtc',v);try{localStorage.setItem('gp.cnt',v?'1':'0')}catch(_){}g('gtCntB').textContent=v?'إخفاء العدّاد':'إظهار العدّاد'}
function micLbl(){g('gtMic').textContent=rec?'⏹ إيقاف الإملاء':'🎤 إملاء بالصوت'}
try{setCnt(localStorage.getItem('gp.cnt')==='1')}catch(_){}
try{goal=+localStorage.getItem('gp.goal')||0}catch(_){}
g('gtGoal').value=goal||'';
const wc=t=>(t.trim().match(/\S+/g)||[]).length;
function upd(){
  if(rec){cnt.textContent='🎤 يسمع… اضغط للإيقاف';return}
  const w=wc(txtOf(cur));cnt.textContent='✍️ '+w+(goal?' / '+goal:'')+' كلمة';
  if(goal&&w>=goal&&!hit){hit=true;toast('🎉 وصلت هدفك!')}if(!goal||w<goal)hit=false;
}
ed.addEventListener('input',()=>{clearTimeout(ut);ut=setTimeout(upd,300)});setInterval(upd,2000);upd();
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode))saved=s.getRangeAt(0).cloneRange()});
const focusEd=()=>{ed.focus();if(saved){const s=getSelection();s.removeAllRanges();s.addRange(saved)}};
const close=()=>ov.classList.remove('on');
function dict(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)return toast('جهازك ما يدعم الإملاء بالصوت');
  if(rec){rec.stop();return}
  rec=new SR();rec.lang='ar-SA';rec.continuous=true;rec.interimResults=false;
  rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal){focusEd();document.execCommand('insertText',false,e.results[i][0].transcript+' ')}};
  rec.onerror=()=>toast('ما قدرت أسمع، تأكد من إذن المايك');
  rec.onend=()=>{rec=null;upd();micLbl()};
  try{rec.start();toast('🎤 يسمع… لإيقافه افتح 🧰 واضغط إيقاف')}catch(_){rec=null}upd();micLbl();
}
function search(q){
  const box=g('gtRes');box.textContent='';q=q.trim().toLowerCase();if(!q)return;
  let n=0;
  papers.forEach((p,i)=>{
    if(n>=30)return;const t=((p.title||'')+'\n'+txtOf(i)),k=t.toLowerCase().indexOf(q);if(k<0)return;n++;
    const d=E('div'),a=Math.max(0,k-25),z=Math.min(t.length,k+q.length+45);
    const h=E('div');h.style.cssText='padding:0;margin:0 0 2px;border:0;font-weight:800';h.textContent='📄 '+(p.title||'ورقة');
    const sn=E('span');sn.append((a?'…':'')+t.slice(a,k).replace(/\n/g,' '));const m=E('b');m.textContent=t.slice(k,k+q.length);sn.append(m,t.slice(k+q.length,z).replace(/\n/g,' ')+(z<t.length?'…':''));
    d.append(h,sn);d.onclick=()=>{close();if(i!==cur){stash();load(i)}upd()};box.appendChild(d);
  });
  if(!n){const d=E('div');d.textContent='ما لقيت شي';d.style.cursor='default';box.appendChild(d)}
}
g('gtQ').addEventListener('input',e=>search(e.target.value));
function backup(){
  try{if(typeof saveNow==='function')saveNow()}catch(_){}
  const o={app:'goldenPaper',v:1,at:Date.now(),ls:{}};
  for(let k=0;k<localStorage.length;k++){const n=localStorage.key(k);o.ls[n]=localStorage.getItem(n)}
  dl('الورقة-الذهبية-نسخة-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(o),'application/json');toast('تم حفظ النسخة ✓');
}
fi.onchange=()=>{
  const f=fi.files[0];if(!f)return;
  f.text().then(t=>{let o=null;try{o=JSON.parse(t)}catch(_){}
    if(!o||o.app!=='goldenPaper'||!o.ls)return toast('هذا مو ملف نسخة احتياطية');
    pend=o;g('gtRs').hidden=false}).finally(()=>{fi.value=''});
};
function restore(){
  if(!pend)return;const o=pend;
  const sk=Storage.prototype.setItem;
  try{localStorage.clear();for(const k in o.ls)sk.call(localStorage,k,o.ls[k])}catch(_){return toast('ما قدرت أسترجع النسخة')}
  Storage.prototype.setItem=function(){};Storage.prototype.removeItem=function(){};
  location.reload();
}
ov.addEventListener('click',e=>{
  if(e.target===ov)return close();
  const a=e.target.closest('button');a&&(a.dataset.a)&&act(a.dataset.a);
});
function act(a){
  if(a==='x')return close();
  if(a==='b'||a==='i'||a==='u'){close();focusEd();return document.execCommand({b:'bold',i:'italic',u:'underline'}[a])}
  if(a==='mic'){close();return dict()}
  if(a==='cnt')return setCnt(!cb());
  if(a==='txt')return dl(ttl()+'.txt',ttl()+'\n\n'+txtOf(cur));
  if(a==='all')return dl('كل-الأوراق.txt',papers.map((p,i)=>'■ '+(p.title||'ورقة')+'\n\n'+txtOf(i)).join('\n\n────────────\n\n'));
  if(a==='copy'){const t=txtOf(cur);return(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('تم النسخ ✓'),()=>toast('ما قدرت أنسخ'))}
  if(a==='share'){if(!navigator.share)return toast('جهازك ما يدعم المشاركة، استخدم النسخ');return navigator.share({title:ttl(),text:txtOf(cur)}).catch(()=>{})}
  if(a==='pdf'){pr.textContent=ttl()+'\n\n'+txtOf(cur);close();return setTimeout(()=>window.print(),250)}
  if(a==='bak')return backup();
  if(a==='res')return fi.click();
  if(a==='doit')return restore();
  if(a==='goal'){goal=Math.max(0,parseInt(g('gtGoal').value,10)||0);try{localStorage.setItem('gp.goal',goal)}catch(_){}hit=true;upd();toast(goal?'تم حفظ الهدف ✓':'تم إلغاء الهدف')}
}
cnt.onclick=()=>{if(rec)return rec.stop();ov.classList.add('on')};
const b=E('button');b.id='gtBtn';b.type='button';b.textContent='🧰 أدوات الكتابة';
b.onclick=()=>{ov.classList.add('on');g('gtRs').hidden=true;pend=null;micLbl()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&rec)rec.stop()});
mp.insertBefore(b,g('helpBtn')||null);
})();

;/* ===== PWA: تسجيل الـ Service Worker (يعمل على https أو localhost فقط) ===== */
(function(){
  if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol))return;
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('./sw.js').catch(function(e){console.warn('SW:',e)});
  });
})();
