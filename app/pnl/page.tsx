'use client';
import {useState} from 'react';
import {useCasino,fmt} from '@/lib/store';
export default function Pnl(){
  const {s}=useCasino();const b=s.ranked.bets;const [f,setF]=useState('All');
  const net=b.reduce((a,x)=>a+x.payout-x.amount,0);const wag=b.reduce((a,x)=>a+x.amount,0);
  const wins=b.filter(x=>x.payout>x.amount).length;
  let c=0;const pts=[0,...[...b].reverse().map(x=>(c+=x.payout-x.amount))];
  const lo=Math.min(...pts),hi=Math.max(...pts),sp=hi-lo||1;
  const line=pts.map((v,i)=>`${(i/Math.max(1,pts.length-1))*600},${150-((v-lo)/sp)*140}`).join(' ');
  const rows=b.filter(x=>f==='All'||x.game===f).slice(0,50);
  const st:[string,string][]=[['Net profit',fmt(net)],['Wagered',fmt(wag)],['Wins / losses',`${wins} / ${b.length-wins}`],['Win rate',b.length?`${((wins/b.length)*100).toFixed(1)}%`:'0%']];
  return <div className="space-y-4">
    <h1 className="text-xl font-semibold">Profit and loss (ranked only)</h1>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{st.map(([k,v])=><div key={k} className="rounded bg-[#1a2c38] p-3"><div className="text-xs text-slate-400">{k}</div><div className={`text-lg font-semibold ${k==='Net profit'?(net>=0?'text-[#00e701]':'text-red-400'):''}`}>{v}</div></div>)}</div>
    <div className="rounded bg-[#1a2c38] p-3"><svg viewBox="0 0 600 160" className="w-full"><polyline fill="none" stroke="#00e701" strokeWidth="2" points={line}/></svg></div>
    <select value={f} onChange={e=>setF(e.target.value)} className="rounded bg-[#1a2c38] p-2">{['All','Mines','Dice','Limbo'].map(g=><option key={g}>{g}</option>)}</select>
    <table className="w-full text-left text-sm"><thead className="text-slate-400"><tr><th>Game</th><th>Bet</th><th>Multiplier</th><th>Payout</th></tr></thead>
      <tbody>{rows.map(x=><tr key={x.id} className="border-t border-slate-700"><td className="py-1">{x.game}</td><td>{fmt(x.amount)}</td><td>{x.mult.toFixed(2)}x</td><td className={x.payout>x.amount?'text-[#00e701]':'text-red-400'}>{fmt(x.payout)}</td></tr>)}</tbody></table>
    {!rows.length&&<p className="text-sm text-slate-400">No ranked bets yet. Switch to Ranked mode and play a game.</p>}
  </div>;
}
