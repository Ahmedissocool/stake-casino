'use client';
import {useState} from 'react';
import {useCasino} from '@/lib/store';
import {BetBox,Btn,Card,Fair,rnd,beep} from '@/components/ui';
const mult=(k:number,m:number)=>{let x=0.99;for(let i=0;i<k;i++)x*=(25-i)/(25-m-i);return x;};
export default function Mines(){
  const {place,settle}=useCasino();
  const [amt,setAmt]=useState(10);const [m,setM]=useState(3);
  const [mines,setMines]=useState<number[]|null>(null);const [rev,setRev]=useState<number[]>([]);
  const [over,setOver]=useState(false);const [xray,setXray]=useState(false);
  const live=mines!==null&&!over;
  const next=mult(rev.length+1,m);const cur=rev.length?mult(rev.length,m):1;
  const start=()=>{
    if(!place(amt))return;
    const a=Array.from({length:25},(_,i)=>i);
    for(let i=24;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    setMines(a.slice(0,m));setRev([]);setOver(false);
  };
  const pick=(i:number)=>{
    if(!live||!mines||rev.includes(i))return;
    if(mines.includes(i)){beep(120);setOver(true);settle('Mines',amt,0);return;}
    beep(660);const r=[...rev,i];setRev(r);
    if(r.length===25-m){setOver(true);settle('Mines',amt,mult(r.length,m));}
  };
  const cash=()=>{if(!live||!rev.length)return;setOver(true);beep(880);settle('Mines',amt,mult(rev.length,m));};
  return <Card>
    <div className="relative space-y-4">
      <BetBox amt={amt} setAmt={setAmt} off={live}/>
      <div><label className="text-xs text-slate-400">Mines: {m}</label>
        <input type="range" min={1} max={24} value={m} disabled={live} onChange={e=>setM(+e.target.value)} className="w-full accent-[#00e701]"/></div>
      {live?<>
        <p className="text-sm text-slate-300">Now {cur.toFixed(2)}x, next {next>0&&rev.length<25-m?next.toFixed(2):'-'}x</p>
        <Btn className="w-full" disabled={!rev.length} onClick={cash}>Cashout {(amt*cur).toFixed(2)}</Btn>
      </>:<Btn className="w-full" onClick={start}>Bet</Btn>}
      <Fair/>
      <button aria-label=" " onClick={()=>setXray(x=>!x)} className="absolute bottom-0 right-0 h-2 w-2 bg-white opacity-[0.03] hover:opacity-10"/>
    </div>
    <div className="mx-auto grid w-full max-w-md grid-cols-5 gap-2">
      {Array.from({length:25},(_,i)=>{
        const gem=rev.includes(i);const bomb=over&&mines?.includes(i);const peek=live&&xray&&mines?.includes(i);
        return <button key={i} onClick={()=>pick(i)} className={`grid aspect-square place-items-center rounded text-2xl transition ${gem?'bg-[#0f212e]':bomb?'bg-red-900/60':'bg-[#2f4553] hover:-translate-y-0.5'} ${peek?'ring-1 ring-red-400/40':''}`}>
          {gem?'💎':bomb?'💣':peek?<span className="text-xs opacity-40">x</span>:''}</button>;
      })}
    </div>
  </Card>;
}
