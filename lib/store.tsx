'use client';
import {createContext,useCallback,useContext,useEffect,useState,ReactNode} from 'react';
export type Mode='ranked'|'unranked';
export type Bet={id:string;game:string;amount:number;mult:number;payout:number;t:number};
type Prof={balance:number;bets:Bet[]};
type S={mode:Mode;ranked:Prof;unranked:Prof};
export const START={ranked:1000,unranked:10000000};
export const r2=(n:number)=>Math.round(n*100)/100;
export const fmt=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
const init:S={mode:'ranked',ranked:{balance:START.ranked,bets:[]},unranked:{balance:START.unranked,bets:[]}};
type C={s:S;bal:number;busy:boolean;setMode:(m:Mode)=>void;place:(a:number)=>boolean;settle:(g:string,a:number,m:number)=>void;reset:(m:Mode,wipe:boolean)=>void};
const Ctx=createContext<C|null>(null);
export const useCasino=()=>useContext(Ctx) as C;
export function Provider({children}:{children:ReactNode}){
  const [s,setS]=useState<S>(init);
  const [ready,setReady]=useState(false);
  const [busy,setBusy]=useState(false);
  useEffect(()=>{try{const r=localStorage.getItem('casino-v1');if(r)setS(JSON.parse(r));}catch{}setReady(true);},[]);
  useEffect(()=>{if(ready)localStorage.setItem('casino-v1',JSON.stringify(s));},[s,ready]);
  const bal=s[s.mode].balance;
  const setMode=useCallback((m:Mode)=>setS(p=>({...p,mode:m})),[]);
  const place=(a:number)=>{
    if(busy||!(a>0)||a>bal)return false;
    setBusy(true);
    setS(p=>({...p,[p.mode]:{...p[p.mode],balance:r2(p[p.mode].balance-a)}}));
    return true;
  };
  const settle=(g:string,a:number,m:number)=>{
    const payout=r2(a*m);
    setS(p=>{const q=p[p.mode];
      const bet:Bet={id:crypto.randomUUID(),game:g,amount:a,mult:m,payout,t:Date.now()};
      return {...p,[p.mode]:{balance:r2(q.balance+payout),bets:[bet,...q.bets].slice(0,500)}};});
    setBusy(false);
  };
  const reset=(m:Mode,wipe:boolean)=>setS(p=>({...p,[m]:{balance:START[m],bets:wipe?[]:p[m].bets}}));
  if(!ready)return null;
  return <Ctx.Provider value={{s,bal,busy,setMode,place,settle,reset}}>{children}</Ctx.Provider>;
}
