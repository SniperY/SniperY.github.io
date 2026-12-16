import {useState} from 'react'
export default function Theme(){
 const [mode,setMode]=useState('auto')
 function cycle(){
   const next=mode==='auto'?'dark':mode==='dark'?'light':'auto'
   document.documentElement.dataset.theme=next
   setMode(next)
 }
 const title=mode==='auto'?'跟随系统，切换到深色':mode==='dark'?'深色，切换到浅色':'浅色，切换到跟随系统'
 return <button className="theme" title={title} aria-label={title} onClick={cycle}>
 <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none">
 {mode==='dark'?<path d="M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z"/>:<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>}
 </svg></button>
}
