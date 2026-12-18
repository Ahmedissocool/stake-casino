'use client';
import {useState} from 'react';
import {useCasino} from '@/lib/store';
import {BetBox,Btn,Card,Fair,rnd,beep} from '@/components/ui';
export default function Limbo(){
  const {place,settle}=useCasino();
  const [amt,setAmt]=useState(10);const [tg,setTg]=useState(2);
  const [show,setShow]=useState(1);const [res,setRes]=useState<boolean|null>(null);
  const play=()=>{
    if(tg<1.01||!place(amt))return;
    setRes(null);
    const r=Math.max(1,Math.floor(99/(1-rnd()))/100);const t0=performance.now();
    const f=(n:number)=>{
      const p=Math.min(1,(n-t0)/700);setShow(1+(r-1)*p*p);
      if(p<1){requestAnimationFrame(f);return;}
      setShow(r);const w=r>=tg;setRes(w);beep(w?880:120);settle('Limbo',amt,w?tg:0);
    };
    requestAnimationFrame(f);
  };
  return <Card>
    <div className="space-y-4"><BetBox amt={amt} setAmt={setAmt}/>
      <div><label className="text-xs text-slate-400">Target multiplier</label>
        <input type="number" min={1.01} step={0.01} value={tg} onChange={e=>setTg(Math.min(1000000,+e.target.value))} className="mt-1 w-full rounded bg-[#0f212e] p-2"/></div>
      <p className="text-sm text-slate-300">Win chance {tg>=1.01?(99/tg).toFixed(4):'-'}%</p>
      <Btn className="w-full" onClick={play}>Bet</Btn><Fair/></div>
    <div className={`grid place-items-center text-7xl font-bold transition ${res===null?'text-white':res?'text-[#00e701]':'text-red-400'}`}>{show.toFixed(2)}x</div>
  </Card>;
}
