'use client';
import Link from 'next/link';
import { useState } from 'react';
export default function Header() {
 const [open,setOpen]=useState(false); const manageLink=process.env.NODE_ENV==='development';
 return <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur"><div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5"><Link href="/" className="text-lg font-black tracking-tight text-[#173b32]">Panera Bread <span className="text-amber-600">Menu</span></Link><nav className="hidden items-center gap-7 text-sm font-semibold md:flex"><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/catering-menu">Catering</Link><Link href="/about-us">About</Link>{manageLink&&<Link href="/admin/menu">Manage menu</Link>}</nav><button className="text-2xl md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>☰</button></div>{open&&<nav className="grid gap-3 border-t p-5 md:hidden"><Link href="/" onClick={()=>setOpen(false)}>Home</Link><Link href="/menu" onClick={()=>setOpen(false)}>Menu</Link><Link href="/catering-menu" onClick={()=>setOpen(false)}>Catering</Link><Link href="/about-us" onClick={()=>setOpen(false)}>About</Link>{manageLink&&<Link href="/admin/menu" onClick={()=>setOpen(false)}>Manage menu</Link>}</nav>}</header>;
}
