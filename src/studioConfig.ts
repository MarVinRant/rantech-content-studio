import { TEMPLATE_LABELS } from './templates';
import type { ProjectType, SocialFormat, TemplateFamily } from './types';

export const families=Object.keys(TEMPLATE_LABELS) as TemplateFamily[];
export const typeLabel:Record<ProjectType,string>={single:'Post',carousel:'Carrossel',stories:'Story'};
export const formatLabel:Record<SocialFormat,string>={'feed-portrait':'Feed vertical','feed-square':'Feed quadrado',story:'Story'};
export type Notice={id:number;text:string;kind:'success'|'error'|'info'};
