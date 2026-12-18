'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,ReactNode} from 'react';
import {Bomb,Dices,Rocket,TrendingUp,Trophy,Crown,RotateCcw} from 'lucide-react';
import {useCasino,fmt} from '@/lib/store';
const nav=[['/mines','Mines',Bomb],['/dice','Dice',Dices],['/limbo','Limbo',Rocket],['/pnl','Profit & Loss',TrendingUp],['/multipliers','Biggest Multipliers',Crown],['/leaderboard','Leaderboard',Trophy]] as const;
export default function Shell({children}:{children:ReactNode}){
  const path=usePathname();const {s,bal,busy,setMode,reset}=useCasino();
  const [open,setOpen]=useState(false);const [wipe,setWipe]=useState(false);
  const m=s.mode;
  return <div className="min-h-screen md:flex">
    <aside className="bg-[#0b1720] p-3 md:w-56">
      <div className="mb-3 text-lg font-bold text-[#00e701]">STAKE-ish</div>
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {nav.map(([h,l,I])=><Link key={h} href={h} className={`flex items-center gap-2 whitespace-nowrap rounded px-3 py-2 text-sm transition ${path===h?'bg-[#1a2c38] text-white':'text-slate-400 hover:bg-[#13242f]'}`}><I size={16}/>{l}</Link>)}
      </nav>
    </aside>
    <div className="flex-1">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-[#1a2c38] p-3">
        <div className="flex rounded bg-[#0f212e] p-1 text-sm">
          {(['ranked','unranked'] as const).map(x=><button key={x} disabled={busy} onClick={()=>setMode(x)} className={`rounded px-3 py-1 capitalize transition disabled:opacity-60 ${m===x?'bg-[#00e701] font-semibold text-black':'text-slate-300'}`}>{x}</button>)}
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#0f212e] px-4 py-2 font-mono">{fmt(bal)}</span>
          <button disabled={busy} onClick={()=>setOpen(true)} className="flex items-center gap-1 rounded bg-[#2f4553] px-3 py-2 text-sm disabled:opacity-40"><RotateCcw size={14}/>Reset</button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-4">{children}</main>
    </div>
    {open&&<div className="fixed inset-0 z-10 grid place-items-center bg-black/70 p-4">
      <div className="w-full max-w-sm rounded-lg bg-[#1a2c38] p-5">
        <h2 className="text-lg font-semibold">Reset {m} balance?</h2>
        <p className="mt-2 text-sm text-slate-300">Your balance goes back to {fmt(m==='ranked'?1000:10000000)}.</p>
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={wipe} onChange={e=>setWipe(e.target.checked)}/>Also wipe {m} history, multipliers and chart</label>
        <div className="mt-4 flex gap-2">
          <button className="flex-1 rounded bg-[#2f4553] py-2" onClick={()=>setOpen(false)}>Cancel</button>
          <button className="flex-1 rounded bg-[#00e701] py-2 font-semibold text-black" onClick={()=>{reset(m,wipe);setOpen(false);setWipe(false);}}>Reset</button>
        </div>
      </div></div>}
  </div>;
}
