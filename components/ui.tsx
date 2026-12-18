'use client';
import {useEffect,useState} from 'react';
import {useCasino,r2} from '@/lib/store';
export const rnd=()=>crypto.getRandomValues(new Uint32Array(1))[0]/2**32;
export function beep(f:number){try{const c=new AudioContext();const o=c.createOscillator();const g=c.createGain();o.frequency.value=f;g.gain.value=0.04;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+0.1);}catch{}}
export const Btn=({className='',...p}:React.ButtonHTMLAttributes<HTMLButtonElement>)=><button {...p} className={`rounded bg-[#00e701] py-3 font-semibold text-black transition active:scale-95 disabled:opacity-40 ${className}`}/>;
export function BetBox({amt,setAmt,off}:{amt:number;setAmt:(n:number)=>void;off?:boolean}){
  const {bal}=useCasino();
  const b='flex-1 rounded bg-[#2f4553] py-1 text-xs hover:bg-[#3d5766] disabled:opacity-40';
  return <div>
    <label className="text-xs text-slate-400">Bet amount</label>
    <input type="number" min={0} value={amt} disabled={off} onChange={e=>setAmt(Math.max(0,+e.target.value))} className="mt-1 w-full rounded bg-[#0f212e] p-2 outline-none focus:ring-1 focus:ring-[#00e701]"/>
    <div className="mt-2 flex gap-2">
      <button className={b} disabled={off} onClick={()=>setAmt(r2(amt/2))}>1/2</button>
      <button className={b} disabled={off} onClick={()=>setAmt(r2(amt*2))}>2x</button>
      <button className={b} disabled={off} onClick={()=>setAmt(bal)}>Max</button>
    </div></div>;
}
export function Fair(){
  const [seed,setSeed]=useState('');const [h,setH]=useState('');
  useEffect(()=>{
    const hex=(u:Uint8Array)=>Array.from(u,b=>b.toString(16).padStart(2,'0')).join('');
    const s=hex(crypto.getRandomValues(new Uint8Array(16)));setSeed(s);
    crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(d=>setH(hex(new Uint8Array(d))));
  },[]);
  return <p className="mt-4 break-all text-[10px] text-slate-500">Client seed {seed} | Server seed hash (SHA-256) {h}</p>;
}
export const Card=({children}:{children:React.ReactNode})=><div className="grid gap-6 rounded-lg bg-[#1a2c38] p-4 md:grid-cols-[300px_1fr]">{children}</div>;
