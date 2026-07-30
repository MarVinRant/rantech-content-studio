import type { ReactNode } from 'react';
import { PanelLeftClose,PanelRightClose } from 'lucide-react';

export function Field({label,help,required,children,error}:{label:string;help:string;required?:boolean;children:ReactNode;error?:string}){return <label className="field"><span>{label} <b>{required?'Obrigatório':'Opcional'}</b></span>{children}<small>{help}</small>{error&&<em>{error}</em>}</label>}
export function Count({n,max}:{n:number;max:number}){return <small className={'count '+(n/max>.83?'near':'')}>{n}/{max}</small>}
export function PanelHeader({kicker,title,close,side}:{kicker:string;title:string;close:()=>void;side:'left'|'right'}){return <header className="panel-head"><div><span className="kicker">{kicker}</span><h2>{title}</h2></div><button className="icon" aria-label={'Recolher painel de '+(side==='left'?'conteúdo':'telas')} onClick={close}>{side==='left'?<PanelLeftClose/>:<PanelRightClose/>}</button></header>}
