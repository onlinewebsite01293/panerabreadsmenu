'use client';

import {useEffect, useState} from 'react';

export default function BackToTop(){
  const [visible,setVisible]=useState(false);

  useEffect(()=>{
    const updateVisibility=()=>setVisible(window.scrollY>320);
    updateVisibility();
    window.addEventListener('scroll',updateVisibility,{passive:true});
    return ()=>window.removeEventListener('scroll',updateVisibility);
  },[]);

  return <button
    type="button"
    aria-label="Back to top"
    title="Back to top"
    onClick={()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)window.scrollTo(0,0);else window.scrollTo({top:0,behavior:'smooth'});}}
    className={`fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-orange-500 text-white shadow-lg transition-all hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 sm:bottom-7 sm:right-7 ${visible?'translate-y-0 opacity-100':'pointer-events-none translate-y-3 opacity-0'}`}
  >
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 14 6-6 6 6"/>
    </svg>
  </button>;
}
