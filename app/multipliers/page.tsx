'use client';
import {useCasino,fmt} from '@/lib/store';
export default function Multipliers(){
  const {s}=useCasino();
  const top=s.ranked.bets.filter(x=>x.mult>0).sort((a,b)=>b.mult-a.mult).slice(0,10);
  return <div className="space-y-4"><h1 className="text-xl font-semibold">Hall of fame: ranked top 10</h1>
    <table className="w-full text-left text-sm"><thead className="text-slate-400"><tr><th>#</th><th>Game</th><th>Multiplier</th><th>Bet</th><th>Payout</th><th>When</th></tr></thead>
      <tbody>{top.map((x,i)=><tr key={x.id} className="border-t border-slate-700"><td className="py-1">{i+1}</td><td>{x.game}</td><td className="text-[#00e701]">{x.mult.toFixed(2)}x</td><td>{fmt(x.amount)}</td><td>{fmt(x.payout)}</td><td>{new Date(x.t).toLocaleString()}</td></tr>)}</tbody></table>
    {!top.length&&<p className="text-sm text-slate-400">No ranked wins yet.</p>}</div>;
}
