'use client';
import {useEffect,useRef,useState} from 'react';
import {navigation} from '../../lib/navigation.mjs';
const Chevron=()=> <svg className="nav-chevron" aria-hidden="true" viewBox="0 0 16 16"><path d="m4 6 4 4 4-4"/></svg>;
export function DesktopNavigation({onNavigate}){
 const [active,setActive]=useState('');const root=useRef(null);
 useEffect(()=>{const outside=e=>{if(!root.current?.contains(e.target))setActive('')};const escape=e=>{if(e.key==='Escape'){root.current?.querySelector('[aria-expanded="true"]')?.focus();setActive('')}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}},[]);
 const choose=(category,item)=>{setActive('');onNavigate(category,item)};
 return <nav className="collection-nav" aria-label="Main navigation" ref={root} onMouseLeave={()=>setActive('')} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setActive('')}}>
  <button onMouseEnter={()=>setActive('')} onClick={()=>choose('New Arrivals')}>WHAT’S NEW</button>
  {navigation.map(({category,items})=><div className={'nav-group'+(active===category?' is-open':'')} key={category} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(category)}}>
   <button className="nav-trigger" id={'nav-trigger-'+category} aria-expanded={active===category} aria-controls={'nav-panel-'+category} onClick={()=>setActive(active===category?'':category)} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setActive(category);requestAnimationFrame(()=>document.getElementById('nav-panel-'+category)?.querySelector('button')?.focus())}}}>{category.toUpperCase()}<Chevron/></button>
   <div className="dropdown" id={'nav-panel-'+category} aria-labelledby={'nav-trigger-'+category} hidden={active!==category}>
    <p className="dropdown-title">{category}</p>
    {items.map((item,i)=><button key={item.label} className={i===0?'dropdown-all':''} onClick={()=>choose(category,item)}>{item.label}</button>)}
   </div>
  </div>)}
  <button onMouseEnter={()=>setActive('')} onClick={()=>choose('Wedding & Festive')}>WEDDING & FESTIVE</button>
 </nav>
}
export function MobileNavigation({onNavigate,onPage}){
 const [expanded,setExpanded]=useState('');
 return <div className="mobile-links collection-mobile">
  <button onClick={()=>onNavigate('All')}>Shop all pieces</button>
  <button onClick={()=>onNavigate('New Arrivals')}>What’s new</button>
  {navigation.map(({category,items})=><div className="mobile-nav-group" key={category}>
   <button className="mobile-nav-trigger" aria-expanded={expanded===category} aria-controls={'mobile-nav-'+category} onClick={()=>setExpanded(expanded===category?'':category)}>{category}<Chevron/></button>
   <div id={'mobile-nav-'+category} className="mobile-submenu" hidden={expanded!==category}>{items.map(item=><button key={item.label} onClick={()=>onNavigate(category,item)}>{item.label}</button>)}</div>
  </div>)}
  <button onClick={()=>onNavigate('Wedding & Festive')}>Wedding & festive</button>
  <div className="mobile-nav-secondary"><button onClick={()=>onPage('about')}>Our story</button><button onClick={()=>onPage('contact')}>Contact & styling</button></div>
 </div>
}
