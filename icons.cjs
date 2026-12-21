
const paths={
 fitness_center:'M2 9v6m3-9v12m0-6h14m0-6v12m3-9v6',
 eco:'M4 19Q1 4 21 3Q21 23 4 19L15 9',
 balance:'M12 3v18m-6 0h12M3 6h18M5 6l-4 9q4 4 8 0L5 6m14 0-4 9q4 4 8 0z',
 spa:'M12 20Q2 19 2 10Q12 11 12 20Q22 18 22 10Q12 11 12 20M8 11Q8 7 12 3Q16 7 16 11',
 bolt:'M14 2L4 14h7l-1 8 10-13h-7z',
 restaurant:'M4 2v7q3 5 6 0V2M7 2v20M19 22V2q-6 4-5 12h5',
 chair_alt:'M5 13V4h14v9M3 13h18v3H3zM5 16v6m14-6v6',
 takeout_dining:'M4 8h16l-2 13H6zM1 4l3 4m16 0 3-4M8 8l8-6',
 delivery_dining:'M2 6h13v11H2zM15 9h4l3 5v3h-7M8 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 arrow_forward:'M3 12h18m-8-8 8 8-8 8',
 directions:'M12 1l11 11-11 11L1 12zM8 15v-4h8m-3-3 3 3-3 3',
 call:'M3 3h5l2 5-3 3 6 6 3-3 5 2v5Q4 21 3 3z',
 chat:'M3 3h18v14H9l-6 5zM7 8h10M7 12h7',
 location_on:'M12 22Q-4 3 12 2Q28 3 12 22M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7'
}
module.exports=d=>{
 d.querySelector('link[href*="Material"]')?.remove()
 for(const e of d.querySelectorAll('.material-symbols-outlined')){
 const path=paths[e.textContent.trim()]
 if(path)e.innerHTML=`<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="${path}"/></svg>`
 }
 for(const p of d.querySelectorAll('footer p,#contact p')){
 if(p.textContent.includes('@healthychef_india'))p.remove()
 else if(!p.children.length)p.innerHTML=p.innerHTML.replace('healthychef.janakpuri@gmail.com','<a href="mailto:healthychef.janakpuri@gmail.com">$&</a>').replace('+91 9911666326','<a href="tel:+919911666326">$&</a>')
 }
}

