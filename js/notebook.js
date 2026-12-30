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
  const GROUPS={iso:'Information Security Organization',lscs:'La Salle Computer Society',csg:'Computer Studies Government',cyberph:'CyberPH',gdfa:'Global Digital Forensics Association',greyhawk:'Greyhawk Manila',fgwb:'For Girls Who Build PH',arcg:'Archers Consulting Group',nexlevr:'NEXLEVR',techbiz:'TechBiz',flyrank:'FlyRank',ahead:'AHEAD','good-trade':'The Good Trade PH',dataannotation:'DataAnnotation',cida:'CIDA','ateneo-de-cebu':'Ateneo de Cebu',interact:'Interact Metro Mandaue',uratex:'Uratex',debate:'Debate',publications:'Publications',community:'Community projects',events:'Events',competitions:'Competitions'};
  pages.forEach(page=>{
    const entries=[...page.querySelectorAll('.experience-entry[data-org]')],groups=e=>e.dataset.org.split(' ');
    if(!entries.length)return;
    const keys=Object.keys(GROUPS).filter(key=>entries.some(e=>groups(e).includes(key)));
    const bar=document.createElement('div'),status=document.createElement('p');
    bar.className='org-filter';bar.setAttribute('role','group');bar.setAttribute('aria-label','Filter entries');
    status.className='org-filter-status';status.setAttribute('role','status');
    const buttons=['',...keys].map(key=>{
      const button=document.createElement('button'),source=entries.find(e=>groups(e)[0]===key)||entries.find(e=>groups(e).includes(key));
      button.type='button';button.setAttribute('aria-pressed',String(!key));
      if(key)button.append(source.querySelector('.entry-heading>:is(img,i)').cloneNode(true));
      if(key)button.setAttribute('aria-label',GROUPS[key]);else button.textContent='Show all';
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
    /* a tile on the summary page flips to its chapter, already filtered */
    book.querySelectorAll('[data-pick][href="#'+page.id+'"]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();filter(link.dataset.pick);show(pages.indexOf(page),true,true);}));
  });
  /* entry text: opens beside the card on hover or keyboard focus; on phones it opens under it on tap */
  const beside=matchMedia('(hover:hover) and (min-width:701px)');
  const cards=[...book.querySelectorAll('.experience-entry:has(.entry-work)')];
  book.classList.add('has-peek');
  function peek(card,open){
    if(open&&beside.matches)cards.forEach(other=>{if(other!==card&&other.classList.contains('is-open'))peek(other,false)});
    card.classList.toggle('is-right',card.offsetLeft>card.parentElement.offsetWidth/3);
    card.classList.toggle('is-open',open);
    card.querySelector('.entry-peek').setAttribute('aria-expanded',String(open));
    const work=card.querySelector('.entry-work');work.style.marginTop='';
    if(!open||!beside.matches)return;
    const box=work.getBoundingClientRect(),floor=(document.querySelector('.sky-walkway')?.getBoundingClientRect().top??innerHeight)-8;
    work.style.marginTop=-Math.max(0,Math.min(box.bottom-floor,box.top-100))+'px';
  }
  cards.forEach((card,i)=>{
    const work=card.querySelector('.entry-work'),title=work.querySelector('h5'),button=document.createElement('button');
    work.id='entry-work-'+i;
    button.type='button';button.className='entry-peek';button.setAttribute('aria-controls',work.id);button.setAttribute('aria-expanded','false');
    button.setAttribute('aria-label',(title?title.textContent:'About this event')+': '+card.querySelector('h4').textContent);
    button.textContent=title?title.textContent:'About this event';
    work.before(button);
    card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&beside.matches)peek(card,true)});
    card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&beside.matches)peek(card,false)});
    card.addEventListener('focusin',()=>{if(beside.matches&&button.matches(':focus-visible'))peek(card,true)});
    card.addEventListener('focusout',e=>{if(beside.matches&&e.relatedTarget&&!card.contains(e.relatedTarget))peek(card,false)});
    card.addEventListener('keydown',e=>{if(e.key==='Escape'&&card.classList.contains('is-open')){button.focus();peek(card,false)}});
    card.addEventListener('click',e=>{if(e.target.closest('.entry-work'))return;const open=card.classList.contains('is-open');if(!beside.matches||!open)peek(card,!open)});
  });
  beside.addEventListener('change',()=>cards.forEach(card=>peek(card,false)));
  /* quest tally under each chapter title */
  pages.forEach(page=>{const all=page.querySelectorAll('.experience-entry:not(.is-next)').length,now=page.querySelectorAll('.experience-entry.is-now').length,copy=page.querySelector('.chapter-summary-copy');if(!all)return;
    if(copy&&all)copy.insertAdjacentHTML('beforeend','<span class="quest-tally">'+(now?now+' ACTIVE \u00b7 ':'')+(all-now)+' CLEARED</span>');});
  book.classList.add('is-paged');fromHash();
})();
