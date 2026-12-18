'use client';
import {useCasino,fmt} from '@/lib/store';
const BOTS:[string,number][]=[['CryptoKing',184250],['LuckyLuna',96400],['SatoshiSam',52310],['DiamondHands',31875],['MineSweeper99',18420],['HighRollerHal',12990],['NeonNova',8750],['PlinkoPete',5120],['CashoutCathy',3340],['BetaBettor',2210],['RiskyRita',1480],['SlowAndSteady',1120],['RookieRoy',640],['BustedBen',230]];
export default function Leaderboard(){
  const {s}=useCasino();
  const rows=[...BOTS,['You',s.ranked.balance] as [string,number]].sort((a,b)=>b[1]-a[1]);
  return <div className="space-y-4"><h1 className="text-xl font-semibold">Leaderboard (ranked balance)</h1>
    <table className="w-full text-left text-sm"><thead className="text-slate-400"><tr><th>Rank</th><th>Player</th><th>Balance</th></tr></thead>
      <tbody>{rows.map(([n,v],i)=><tr key={n} className={`border-t border-slate-700 ${n==='You'?'bg-[#1a2c38] font-semibold text-[#00e701]':''}`}><td className="py-1">{i+1}</td><td>{n}</td><td>{fmt(v)}</td></tr>)}</tbody></table></div>;
}
