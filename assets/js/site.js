'use strict'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const root=document.documentElement, en=root.lang==='en',t=(zh,eng)=>en?eng:zh
const base=document.body.dataset.root, header=$('header'),toggle=$('#toggle'),sheet=$('#sheet'),query=$('#query')
const motion=matchMedia('(prefers-reduced-motion:reduce)'),dark=matchMedia('(prefers-color-scheme:dark)')
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem('dh.'+k);if(v===null)localStorage.removeItem('dh.'+k);else localStorage.setItem('dh.'+k,v)}catch{}}
// Only off-site web links get an external-link mark. A local demo may run on another port.
function isExternal(a){
 return /^https?:$/.test(a.protocol)&&a.origin!==location.origin
}
for(const a of all('a[href]:not(.demo-link)')){
 if(isExternal(a))a.classList.add('outbound')
}
const other=$('#language')
const readingNodes=()=>all('#home,#writing,#projects,#about,.prose :is(h2,h3,h4,h5,h6)')
function systemLang(){return /^zh/i.test(navigator.language||'zh')?'zh':'en'}
function resetVisible(){$('#resetPrefs').hidden=!!query.value.trim()||!(store('lang')||store('theme'))}
function theme(){
 const choice=store('theme')
 const on=choice?choice==='dark':dark.matches
 root.classList.toggle('night',on)
 $('#mode').setAttribute('aria-pressed',on)
 $('#mode').innerHTML=on?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/></svg>'
 resetVisible()
}
theme()
dark.addEventListener('change',theme)
$('#mode').onclick=()=>{store('theme',root.classList.contains('night')?'light':'dark');theme()}
if(other){
 if(!en&&document.body.dataset.kind==='home'&&!location.hash&&!document.referrer.startsWith(location.origin+'/')&&(store('lang')||systemLang())==='en')location.replace(other.href)
 other.addEventListener('click',()=>{
  store('lang',other.hreflang)
  const url=new URL(other.href)
  url.search=location.search
  // The previous hash can outlive the section after a manual scroll. Restore only the visible position.
  url.hash=''
  other.href=url.href
  try{
   const nodes=readingNodes()
   const at=nodes.filter(x=>x.getBoundingClientRect().top<120).length-1
   sessionStorage.setItem('vellum.switch',JSON.stringify({to:url.pathname,at,offset:nodes[at]?.getBoundingClientRect().top}))
  }catch{}
 })
}
$('#resetPrefs').onclick=()=>{
 store('lang',null);store('theme',null);theme()
 if(other&&systemLang()!==root.lang)location.assign(other.href)
 else menu(false)
}
const results=$('#matches'),clearQuery=$('#clear-query')
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>'
let activeHit=-1,index=null,loading
function searchData(){return index||[]}
function loadIndex(){
 if(!loading)loading=fetch(base+'index.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{index=data.map(item=>item.entry);if(query.value)search()}).catch(()=>{loading=null;if(query.value)results.textContent=t('暂时无法加载搜索索引','Search is unavailable')})
}
function menu(open){
 header.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open);sheet.inert=!open
 if(open){query.value='';search();$('.sheetclip').scrollTop=0;loadIndex()}
 else if(sheet.contains(document.activeElement))toggle.focus({preventScroll:true})
}
toggle.onclick=()=>menu(sheet.inert)
$('#shade').onclick=()=>menu(false)
header.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!sheet.inert&&!e.isComposing){e.preventDefault();menu(false)}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();menu(true);query.focus({preventScroll:true})}
})
document.addEventListener('focusin',e=>{if(!sheet.inert&&!header.contains(e.target))menu(false)})
document.addEventListener('wheel',e=>{if(!sheet.inert&&!sheet.contains(e.target)&&!e.ctrlKey)e.preventDefault()},{passive:false})
query.oninput=search
query.onkeydown=searchKeys
function marked(node,str,key){
 const s=str.toLowerCase();let at=0,next
 while((next=s.indexOf(key,at))!==-1){
  node.append(str.slice(at,next));const m=document.createElement('mark');m.textContent=str.slice(next,next+key.length);node.append(m);at=next+key.length
 }
 node.append(str.slice(at))
}
function search(){
 const term=query.value.trim().toLowerCase()
 $('.extra').hidden=!!term;resetVisible();clearQuery.hidden=!query.value;results.hidden=!term;results.replaceChildren();activeHit=-1
 query.setAttribute('aria-expanded',String(!!term));query.removeAttribute('aria-activedescendant')
 if(!term)return
 if(!index){results.textContent=t('正在搜索…','Searching…');loadIndex();return}
 const matches=searchData().map(([href,title,kind,description,text='',source=''])=>{
  // Source-only matches link to the article but show its introduction.
  let body=description||text,pos=body.toLowerCase().indexOf(term)
  if(pos<0&&description){
   pos=text.toLowerCase().indexOf(term)
   if(pos>=0)body=text
  }
  let rank
  if(title.toLowerCase().includes(term))rank=0
  else if(kind.toLowerCase().includes(term))rank=1
  else if(pos>=0)rank=2
  else if(source.toLowerCase().includes(term))rank=3
  else return
  return {href,title,kind,body,pos,rank}
 }).filter(Boolean).sort((a,b)=>a.rank-b.rank)
 const info=document.createElement('div');info.className='result-info'
 info.textContent=matches.length?t('找到 '+matches.length+' 项',matches.length+' result'+(matches.length===1?'':'s')):t('没有匹配的内容，试试更短的关键词。','No matches. Try a shorter keyword.')
 results.append(info)
 let drawn=0
 function more(){
  for(const {href,title,kind,body,pos} of matches.slice(drawn,drawn+10)){
   const b=document.createElement('a');b.href=href;b.className='hit';b.id='hit-'+drawn++;b.setAttribute('role','option')
   b.innerHTML='<div><strong></strong><span class="kind"></span><small></small></div>'+arrow
   if(isExternal(b))b.querySelector('svg').classList.add('outbound-hit')
   const length=en?130:68
   const start=Math.max(0,Math.min(pos-(en?28:12),body.length-length)),end=Math.max(start+length,pos+term.length)
   marked(b.querySelector('.kind'),kind,term);marked(b.querySelector('strong'),title,term)
   marked(b.querySelector('small'),(start?'…':'')+body.slice(start,end)+(body.length>end?'…':''),term)
   results.append(b)
  }
  if(drawn<matches.length){
   const btn=document.createElement('button');btn.className='more-hits';btn.textContent=t('显示更多','Show more')
   btn.onclick=()=>{const start=drawn;btn.remove();more();$('#hit-'+start)?.focus()};results.append(btn)
  }
 }
 more()
}
clearQuery.onclick=()=>{query.value='';search();query.focus({preventScroll:true})}
function searchKeys(e){
 if(e.isComposing||e.keyCode===229)return
 let hits=all('.results .hit');if(!hits.length)return
 if(e.key==='Enter'){e.preventDefault();hits[Math.max(0,activeHit)]?.click();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 if(e.key==='ArrowDown'&&activeHit===hits.length-1&&$('.more-hits')){$('.more-hits').click();query.focus({preventScroll:true});hits=all('.results .hit')}
 activeHit=activeHit<0?(e.key==='ArrowDown'?0:hits.length-1):(activeHit+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length
 hits.forEach((b,i)=>b.setAttribute('aria-selected',String(i===activeHit)))
 query.setAttribute('aria-activedescendant',hits[activeHit].id)
 hits[activeHit].scrollIntoView({block:'nearest'})
}

const host=$('[data-feed]')
if(host){
 const home=host.id==='rows', box=$('[data-list]'),size=Number(box.dataset.size)
 const buttons=all('[data-category]'),pages=$('.pages')
 const archiveRows=[]
 let yearLabel=''
 for(const node of host.children){
  if(node.tagName==='H2')yearLabel=node.textContent
  else if(node.matches('.archive-row'))archiveRows.push({type:node.dataset.type,node,year:yearLabel})
 }
 let docs,task
 function homeIndex(){
  return task??=fetch(base+'posts/').then(r=>{if(!r.ok)throw Error();return r.text()}).then(html=>{
   const doc=new DOMParser().parseFromString(html,'text/html')
   return Array.from(doc.querySelectorAll('.archive-row'),x=>({type:x.dataset.type,node:x}))
  })
 }
 let serial=0
 async function renderList(category='',page=1,anim=true){
  const token=++serial
  if(!buttons.some(b=>b.dataset.category===category))category=''
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.category===category))
  let items
  if(home){
   try{docs??=await homeIndex()}catch{location.href=base+'posts/?category='+encodeURIComponent(category);return}
   if(token!==serial)return
   items=docs
  }else items=archiveRows
  const filtered=items.filter(x=>!category||x.type===category)
  const count=Math.max(1,Math.ceil(filtered.length/size))
  page=Math.max(1,Math.min(page,count))
  const next=document.createDocumentFragment()
  let year=''
  for(const entry of filtered.slice((page-1)*size,page*size)){
   if(!home&&year!==entry.year){
    year=entry.year;const h=document.createElement('h2');h.textContent=year;next.append(h)
   }
   const a=entry.node.cloneNode(true)
   if(home){
    a.className='item'
    const name=a.querySelector('span'),d=document.createElement('div'),small=document.createElement('small')
    small.textContent=a.dataset.summary;name.before(d);d.append(name,small)
    a.querySelector('time').textContent=a.dataset.date
   }
   next.append(a)
  }
  if(!filtered.length)next.append(t('暂无文章','No articles yet'))
  const height=host.offsetHeight
  host.replaceChildren(next)
  if(anim&&!motion.matches){
   host.getAnimations().forEach(a=>a.cancel())
   host.animate([{opacity:.1},{opacity:1}],{duration:200,easing:'ease-out'})
   if(home)host.animate([{height:height+'px'},{height:host.offsetHeight+'px'}],{duration:210,easing:'ease-out'})
  }
  if(home){
   const link=$('[data-all]');link.href=base+'posts/'+(category?'?category='+category:'')
   link.textContent=(category?t('查看此分类','View category'):t('全部文章','All writing'))+' →'
  }else{
   $('[data-count]').textContent=t('共 '+filtered.length+' 篇',filtered.length+(filtered.length===1?' post':' posts'))
   pages.hidden=count===1
   pages.replaceChildren()
   const button=(label,to)=>{const b=document.createElement('button');b.textContent=label;b.disabled=to<1||to>count;b.onclick=()=>{change(category,to);window.scrollTo({top:0})};return b}
   pages.append(button(t('上一页','Previous'),page-1),page+' / '+count,button(t('下一页','Next'),page+1))
  }
 }
 function change(c,p){
  if(!home){const q=new URL(location.href);q.search='';if(c)q.searchParams.set('category',c);if(p>1)q.searchParams.set('page',p);if(q.href!==location.href)history.pushState({},'',q)}
  renderList(c,p)
 }
 for(const b of buttons)b.onclick=()=>{if(b.getAttribute('aria-pressed')!=='true')change(b.dataset.category,1)}
 if(!home){
  const restore=()=>{const params=new URLSearchParams(location.search);renderList(params.get('category')||'',parseInt(params.get('page'))||1,false)}
  addEventListener('popstate',restore);restore()
 }
}
if($('#type'))$('#type').onclick=e=>{
 const on=e.target.getAttribute('aria-pressed')!=='true'
 e.target.setAttribute('aria-pressed',on)
 $('#detail').style.setProperty('--size',on?'21px':'')
}
for(const pre of all('.prose pre')){
 const code=pre.querySelector('code')||pre
 const box=document.createElement('div');box.className='codebox'
 const source=pre.closest('.highlight')||pre
 source.before(box);box.append(source)
 const bar=document.createElement('div'),tag=document.createElement('span'),copy=document.createElement('button')
 bar.className='code-head';tag.textContent=code.dataset.lang||code.className.match(/language-([\w+#.-]+)/)?.[1]||'text'
 copy.textContent=t('复制','Copy');bar.append(tag,copy);box.prepend(bar);pre.tabIndex=0
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(code.textContent);copy.textContent=t('已复制','Copied')}catch{
 const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r);copy.textContent=t('已选中','Selected')
 }setTimeout(()=>copy.textContent=t('复制','Copy'),1600)}
}
// Collapse before native fragment navigation so the browser uses the final heading position.
all('details #TableOfContents a').forEach(a=>a.addEventListener('click',e=>{
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 a.closest('details').open=false
}))
try{
 const state=JSON.parse(sessionStorage.getItem('vellum.switch'))
 sessionStorage.removeItem('vellum.switch')
 if(state?.to===location.pathname){
  const node=readingNodes()[state.at]
  if(node)requestAnimationFrame(()=>scrollBy({top:node.getBoundingClientRect().top-state.offset,behavior:'instant'}))
 }
}catch{}
const home=$('#home'),scene=$('.scene'),toc=all('.toc a'),heads=all('.prose :is(h2,h3,h4,h5,h6)'),nav=all('.bar nav a,.mobile a')
let raf=0
function frame(){
 raf=0
 const y=scrollY,h=innerHeight,limit=Math.max(1,root.scrollHeight-h)
 header.classList.toggle('docked',y>28)
 let index=document.body.dataset.kind==='academic'?4:1
 if(home){
  index=0
  const ratio=Math.min(1,y/home.offsetHeight),lift=motion.matches?0:Math.round(38*ratio)
  $('.dock').style.setProperty('--lift',lift+'px')
  $('.dock').style.setProperty('--cue',motion.matches?1:Math.max(.55,1-1.4*ratio))
  $('#paper').style.setProperty('--round',lift+'px')
  scene.style.transform=motion.matches||!ratio?'none':'translateY('+Math.round(ratio*home.offsetHeight*.15)+'px) scale('+(1+ratio*.026)+')'
  all('.reveal').forEach((el,i)=>{if(el.getBoundingClientRect().top<h*.41)index=i+1})
  if(y>=limit-3)index=3
 }else if($('article')){
  const active=y>=limit-4?toc.length-1:Math.max(0,heads.filter(el=>el.getBoundingClientRect().top<=header.offsetHeight+60).length-1)
  toc.forEach((el,i)=>el.classList.toggle('active',i===active))
  $('#progress').style.transform='scaleX('+Math.min(1,y/limit)+')'
 }
 nav.forEach((a,i)=>{if(i%5===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
if(home)home.onpointermove=e=>{if(!motion.matches&&e.pointerType==='mouse'){home.style.setProperty('--x',e.clientX+'px');home.style.setProperty('--y',e.clientY+scrollY+'px')}}
frame();addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);motion.addEventListener('change',tick)

for(const button of all('[data-copy-feed]')){
 const input=button.closest('.feed-box').querySelector('input')
 button.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(input.value)
   button.textContent=t('已复制','Copied')
  }catch{
   input.focus();input.select()
   button.textContent=t('请手动复制','Copy selection')
  }
  setTimeout(()=>button.textContent=t('复制地址','Copy link'),2200)
 }
}

const discussion=$('.giscus[data-repo-id]')
if(discussion){
 const script=document.createElement('script')
 const palette=()=>root.classList.contains('night')?'dark':'light'
 Object.assign(script.dataset,discussion.dataset,{
  mapping:'specific',strict:'1',reactionsEnabled:'1',emitMetadata:'0',
  inputPosition:'top',theme:palette(),loading:'lazy'
 })
 script.src='https://giscus.app/client.js'
 script.crossOrigin='anonymous'
 script.async=true
 discussion.append(script)
 const syncComments=()=>{
  script.dataset.theme=palette()
  discussion.querySelector('iframe')?.contentWindow?.postMessage(
   {giscus:{setConfig:{theme:palette()}}},'https://giscus.app')
 }
 new MutationObserver(syncComments).observe(root,{attributes:true,attributeFilter:['class']})
 discussion.addEventListener('load',syncComments,true)
}
