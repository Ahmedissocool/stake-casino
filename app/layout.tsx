import './globals.css';
import type {ReactNode} from 'react';
import {Provider} from '@/lib/store';
import Shell from '@/components/Shell';
export const metadata={title:'Stake Casino (virtual currency)',description:'Play-money casino. No real money.'};
export default function Root({children}:{children:ReactNode}){
  return <html lang="en"><body><Provider><Shell>{children}</Shell></Provider></body></html>;
}
