"use client";
import { useEffect, useState } from 'react';
export default function CookieConsent(){
  const [show,setShow]=useState(false);
  useEffect(()=>{ setShow(!localStorage.getItem('cookie-consent')); },[]);
  if(!show) return null;
  return (<div style={{position:'fixed',bottom:16,left:16,right:16,background:'#111827',color:'#fff',padding:12,borderRadius:8,display:'flex',justifyContent:'space-between',alignItems:'center',zIndex:1000}}><span>This site uses cookies for essential functionality. </span><button onClick={()=>{ localStorage.setItem('cookie-consent','1'); setShow(false); }} style={{background:'#2563eb',border:'none',padding:'8px 12px',borderRadius:6,color:'#fff'}}>OK</button></div>);
}
