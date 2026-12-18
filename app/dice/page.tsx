'use client';
import {useState} from 'react';
import {useCasino} from '@/lib/store';
import {BetBox,Btn,Card,Fair,rnd,beep} from '@/components/ui';
export default function Dice(){
  const {place,settle}=useCasino();
  const [amt,setAmt]=useState(10);const [t,setT]=useState(50);const [over,setOver]=useState(true);
  const [roll,setRoll]=useState<number|null>(null);const [win,setWin]=useState(false);
  const chance=over?100-t:t;const mult=Math.floor(9900/chance)/100;
  const play=()=>{
    if(!place(amt))return;
    const r=Math.floor(rnd()*10000)/100;const w=over?r>t:r<t;
    setRoll(r);setWin(w);beep(w?880:120);settle('Dice',amt,w?mult:0);
  };
  return <Card>
    <div className="space-y-4"><BetBox amt={amt} setAmt={setAmt}/>
      <p className="text-sm text-slate-300">Multiplier {mult.toFixed(2)}x, win chance {chance}%</p>
      <button className="w-full rounded bg-[#2f4553] py-2 text-sm" onClick={()=>setOver(o=>!o)}>Roll {over?'over':'under'} {t}</button>
      <Btn className="w-full" onClick={play}>Roll</Btn><Fair/></div>
    <div className="flex flex-col justify-center gap-6">
      <div className={`text-center text-6xl font-bold transition ${roll===null?'text-slate-500':win?'text-[#00e701]':'text-red-400'}`}>{roll===null?'--':roll.toFixed(2)}</div>
      <input type="range" min={2} max={98} value={t} onChange={e=>setT(+e.target.value)} className="w-full accent-[#00e701]"/>
    </div>
  </Card>;
}
