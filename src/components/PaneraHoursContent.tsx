'use client';
import {useEffect,useRef} from 'react';
export default function PaneraHoursContent({content,config,logic}:{content:string;config:string;logic:string}){
 const root=useRef<HTMLDivElement>(null); const started=useRef(false);
 useEffect(()=>{if(started.current)return;started.current=true;
  try{const run=document.createElement('script');run.text=logic;document.body.appendChild(run);window.dispatchEvent(new Event('load'));}catch(e){console.error('Panera schedule setup failed',e)}
 },[config,logic]);
 return <div ref={root} className="bg-panera-cream text-panera-espresso font-sans antialiased" dangerouslySetInnerHTML={{__html:content}}/>;
}
