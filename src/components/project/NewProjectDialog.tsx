import { useEffect,useState,type ReactNode,type FormEvent } from 'react';
import { X } from 'lucide-react';
import { createProject } from '../../models';
import { TEMPLATE_LABELS } from '../../templates';
import { families,formatLabel,typeLabel } from '../../studioConfig';
import { FORMAT_SIZES,type ProjectType,type SocialFormat,type StudioProject,type TemplateFamily,type ThemeName } from '../../types';

const newDraft={name:'',type:'single' as ProjectType,format:'feed-portrait' as SocialFormat,family:'cover' as TemplateFamily,theme:'navy' as ThemeName};

export function NewProjectDialog({open,close,create}:{open:boolean;close:()=>void;create:(p:StudioProject)=>void}){
 const [draft,setDraft]=useState(newDraft);const [error,setError]=useState('');
 useEffect(()=>{if(open){setDraft(newDraft);setError('')}},[open]);
 useEffect(()=>{if(!open)return;const fn=(e:KeyboardEvent)=>{if(e.key==='Escape')close()};document.addEventListener('keydown',fn);return()=>document.removeEventListener('keydown',fn)},[open,close]);
 if(!open)return null;
 function submit(e:FormEvent){e.preventDefault();if(!draft.name.trim()){setError('Dê um nome ao projeto para continuar.');return}const project=createProject(draft.name.trim(),draft.format,draft.type,draft.family);project.slides[0].theme=draft.theme;create(project)}
 return <div className="dialog-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><form className="dialog" role="dialog" aria-modal="true" aria-label="Criar projeto" onSubmit={submit}><header><div><span className="kicker">NOVO PROJETO</span><h2>O que você quer criar?</h2><p>Escolha a intenção. O Studio monta a composição.</p></div><button type="button" className="icon" aria-label="Fechar" onClick={close}><X/></button></header><div className="dialog-content"><label className="field"><span>Nome do projeto <b>Obrigatório</b></span><input autoFocus value={draft.name} onChange={e=>{setDraft({...draft,name:e.target.value});setError('')}} placeholder="Ex.: Checklist de presença digital" aria-invalid={!!error}/><small>Use um nome fácil de encontrar depois.</small>{error&&<em>{error}</em>}</label><Choice title="O que deseja criar?">{(['single','carousel','stories'] as ProjectType[]).map(v=><button type="button" className={draft.type===v?'selected':''} onClick={()=>setDraft({...draft,type:v})} key={v}>{typeLabel[v]}</button>)}</Choice><Choice title="Onde será publicado?">{(Object.keys(formatLabel) as SocialFormat[]).map(v=><button type="button" className={draft.format===v?'selected':''} onClick={()=>setDraft({...draft,format:v})} key={v}><strong>{formatLabel[v]}</strong><small>{FORMAT_SIZES[v].width} × {FORMAT_SIZES[v].height}</small></button>)}</Choice><Choice title="Qual é o objetivo do conteúdo?" wide>{families.map(v=><button type="button" className={draft.family===v?'selected':''} onClick={()=>setDraft({...draft,family:v})} key={v}>{TEMPLATE_LABELS[v]}</button>)}</Choice><Choice title="Tema inicial"><button type="button" className={draft.theme==='navy'?'selected':''} onClick={()=>setDraft({...draft,theme:'navy'})}>Navy</button><button type="button" className={draft.theme==='light'?'selected':''} onClick={()=>setDraft({...draft,theme:'light'})}>Claro</button></Choice></div><footer><button type="button" onClick={close}>Cancelar</button><button className="primary" type="submit">Criar projeto</button></footer></form></div>;
}
function Choice({title,wide,children}:{title:string;wide?:boolean;children:ReactNode}){return <fieldset><legend>{title}</legend><div className={wide?'choices wide':'choices'}>{children}</div></fieldset>}


