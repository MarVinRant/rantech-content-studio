import { AlertTriangle,Check,X } from 'lucide-react';
import type { Notice } from '../../studioConfig';

export function Toasts({items,close}:{items:Notice[];close:(id:number)=>void}){
 return <div className="toast-stack" aria-live="polite">{items.map(n=><button className={'toast-item '+n.kind} onClick={()=>close(n.id)} key={n.id}>{n.kind==='success'?<Check/>:<AlertTriangle/>}<span>{n.text}</span><X/></button>)}</div>;
}
