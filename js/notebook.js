/* A bound notebook with accessible chapter tabs and real page navigation. */
(() => {
  'use strict';
  const book = document.getElementById('experience-notebook');
  if (!book) return;
  const pages = [...book.querySelectorAll('.notebook-page')];
  const tabs = [...book.querySelectorAll('.notebook-tabs a')];
  let current = 0;
  book.querySelector('.notebook-tabs').setAttribute('role','tablist');
  book.querySelectorAll('.notebook-controls').forEach(el=>el.hidden=false);
  tabs.forEach((tab,i)=>{
    tab.id='notebook-tab-'+i;tab.setAttribute('role','tab');tab.setAttribute('aria-controls',pages[i].id);
    pages[i].setAttribute('role','tabpanel');pages[i].setAttribute('aria-labelledby',tab.id);pages[i].tabIndex=0;
    tab.addEventListener('click',event=>{event.preventDefault();show(i,true,false);});
    tab.addEventListener('keydown',event=>{
      let next;
      if(event.key==='ArrowRight')next=(i+1)%tabs.length;
      else if(event.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=tabs.length-1;
      if(next!==undefined){event.preventDefault();show(next,true,false);tabs[next].focus();}
    });
  });
  function show(index,save=false,scroll=false){
    current=Math.max(0,Math.min(pages.length-1,index));
    pages.forEach((page,i)=>page.hidden=i!==current);
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===current));tab.tabIndex=i===current?0:-1;});
    book.querySelectorAll('[data-notebook-prev]').forEach(b=>b.disabled=current===0);
    book.querySelectorAll('[data-notebook-next]').forEach(b=>b.disabled=current===pages.length-1);
    book.querySelectorAll('.notebook-page-number').forEach(el=>el.textContent='Page '+(current+1)+' / '+pages.length+' - '+tabs[current].textContent);
    if(save)history.replaceState(null,'','#'+pages[current].id);
    if(scroll){book.scrollIntoView({block:'start'});pages[current].focus({preventScroll:true});}
  }
  book.querySelectorAll('[data-notebook-prev]').forEach(b=>b.addEventListener('click',()=>show(current-1,true,true)));
  book.querySelectorAll('[data-notebook-next]').forEach(b=>b.addEventListener('click',()=>show(current+1,true,true)));
  function fromHash(){const i=pages.findIndex(p=>p.id===location.hash.slice(1));show(i<0?0:i);if(i>=0)requestAnimationFrame(()=>book.scrollIntoView({block:'start'}));}
  window.addEventListener('hashchange',fromHash);
  /* logo filter: one button per group named in the chapter's data-org attributes */
  const GROUPS={iso:'Information Security Organization',lscs:'La Salle Computer Society',csg:'Computer Studies Government',arcg:'Archers Consulting Group',nexlevr:'NEXLEVR',techbiz:'TechBiz',flyrank:'FlyRank',ahead:'AHEAD','good-trade':'The Good Trade PH',dataannotation:'DataAnnotation',cida:'CIDA','ateneo-de-cebu':'Ateneo de Cebu',interact:'Interact Metro Mandaue',uratex:'Uratex',debate:'Debate',publications:'Publications',community:'Community projects',events:'Events',competitions:'Competitions'};
  pages.forEach(page=>{
    const entries=[...page.querySelectorAll('.experience-entry[data-org]')],groups=e=>e.dataset.org.split(' ');
    const keys=Object.keys(GROUPS).filter(key=>entries.some(e=>groups(e).includes(key)));
    const bar=document.createElement('div'),status=document.createElement('p');
    bar.className='org-filter';bar.setAttribute('role','group');bar.setAttribute('aria-label','Filter entries');
    status.className='org-filter-status';status.setAttribute('role','status');
    const buttons=['',...keys].map(key=>{
      const button=document.createElement('button'),source=entries.find(e=>groups(e)[0]===key)||entries.find(e=>groups(e).includes(key));
      button.type='button';button.setAttribute('aria-pressed',String(!key));
      if(key)button.append(source.querySelector('.entry-heading>:is(img,i)').cloneNode(true));
      button.append(key?GROUPS[key]:'Show all');
      button.addEventListener('click',()=>filter(button.getAttribute('aria-pressed')==='true'?'':key));
      bar.append(button);return button;
    });
    function filter(key){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(['',...keys][i]===key)));
      entries.forEach(e=>e.hidden=!!key&&!groups(e).includes(key));
      page.classList.toggle('is-filtered',!!key);
      page.querySelectorAll('.org-grid').forEach(grid=>{
        const empty=!grid.querySelector('.experience-entry:not([hidden])'),label=grid.previousElementSibling;
        grid.hidden=empty;if(label&&label.matches('.sub-label'))label.classList.toggle('has-entries',!empty);
      });
      const n=entries.filter(e=>!e.hidden).length;
      status.textContent=key?n+(n===1?' entry':' entries')+' for '+GROUPS[key]:'';
    }
    page.querySelector('.chapter-content').prepend(bar,status);
  });
  /* quest tally under each chapter title */
  pages.forEach(page=>{const all=page.querySelectorAll('.experience-entry:not(.is-next)').length,now=page.querySelectorAll('.experience-entry.is-now').length,copy=page.querySelector('.chapter-summary-copy');
    if(copy&&all)copy.insertAdjacentHTML('beforeend','<span class="quest-tally">'+(now?now+' ACTIVE \u00b7 ':'')+(all-now)+' CLEARED</span>');});
  book.classList.add('is-paged');fromHash();
})();
