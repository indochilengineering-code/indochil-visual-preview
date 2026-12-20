(()=>{
const menu=document.querySelector('#menu'),icon=menu?.querySelector('span');
if(icon){const width=icon.getBoundingClientRect().width;if(width)icon.style.width=width+'px';new MutationObserver(()=>icon.textContent=menu.getAttribute('aria-expanded')==='true'?'×':'☰').observe(menu,{attributes:true,attributeFilter:['aria-expanded']})}
// Snapshot computed values before any chevron writes to avoid layout thrashing.
const summaries=[];
for(const s of document.querySelectorAll('details>summary')){
 const style=getComputedStyle(s);
 if(style.display==='list-item'&&style.listStyleType!=='none')
  summaries.push([s,style.paddingLeft,style.paddingTop]);
}
for(const [s,left,top] of summaries){
 s.classList.add('with-chevron');s.style.setProperty('--ie-left',left);s.style.setProperty('--ie-top','calc('+top+' + .53em)');
 const mark=document.createElement('i');mark.className='ie-chevron';mark.setAttribute('aria-hidden','true');s.append(mark)
}
for(const el of document.querySelectorAll('a.sp-card>span:last-child,.solution-feature a,.service-path-card a')){
 const nodes=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=nodes.nextNode()){const match=n.textContent.match(/[→↗]/);if(!match)continue;const arrow=n.splitText(match.index);arrow.splitText(1);const span=document.createElement('span');span.className='ie-arrow';span.setAttribute('aria-hidden','true');arrow.replaceWith(span);span.append(arrow);break}
}
for(const box of document.querySelectorAll('.output')){
 const feedback=box.querySelector('.copied'),button=box.querySelector('.copy');if(!button||!feedback)continue;
 const original=button.textContent;let timer;new MutationObserver(()=>{clearTimeout(timer);button.textContent=original;if(feedback.textContent.trim()==='Copied.'){button.textContent='Copied ✓';timer=setTimeout(()=>button.textContent=original,1700)}}).observe(feedback,{subtree:true,childList:true,characterData:true})
}
})();
