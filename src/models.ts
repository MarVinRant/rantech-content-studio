import { z } from 'zod';
import type { ProjectType, SocialFormat, StudioProject, TemplateFamily } from './types';
export const CURRENT_SCHEMA_VERSION=1;
export const contentSchema=z.object({eyebrow:z.string().max(32),title:z.string().min(1).max(120),body:z.string().max(360),items:z.array(z.string().max(100)).max(6),cta:z.string().max(48),image:z.string().optional(),imageName:z.string().optional(),focalX:z.number().min(0).max(100),focalY:z.number().min(0).max(100),evidence:z.string().max(160).optional()});
export const slideSchema=z.object({id:z.string(),family:z.enum(['cover','educational','checklist','process','offer','comparison','case','mockup','diagram','cta']),variant:z.string(),theme:z.enum(['navy','light']),content:contentSchema});
export const projectSchema=z.object({id:z.string(),name:z.string().min(1).max(80),schemaVersion:z.literal(1),format:z.enum(['feed-portrait','feed-square','story']),type:z.enum(['single','carousel','stories']),slides:z.array(slideSchema).min(1).max(10),activeSlideId:z.string(),createdAt:z.string(),updatedAt:z.string()});
const uid=()=>crypto.randomUUID();
const defaults:Record<TemplateFamily,{eyebrow:string;title:string;body:string;items:string[];cta:string}>={
 cover:{eyebrow:'PRESENÇA DIGITAL',title:'Clareza antes de tecnologia.',body:'Uma presença digital organizada ajuda seu negócio a transmitir confiança e abrir novas conversas.',items:[],cta:'Entenda o próximo passo'},
 educational:{eyebrow:'RANTECH EXPLICA',title:'Seu site precisa responder três perguntas.',body:'Quem você ajuda, qual problema resolve e como começar uma conversa.',items:['Quem você ajuda','O que você resolve','Como entrar em contato'],cta:'Salve para revisar depois'},
 checklist:{eyebrow:'CHECKLIST',title:'Sua presença digital transmite confiança?',body:'Use estes pontos como uma revisão inicial.',items:['Informações atualizadas','Mensagem principal clara','Contato fácil de encontrar','Experiência adequada no celular'],cta:'Converse com a RanTech'},
 process:{eyebrow:'COMO TRABALHAMOS',title:'Entender antes de construir.',body:'Um processo consultivo reduz suposições e prioriza o que realmente importa.',items:['Entender','Diagnosticar','Criar','Acompanhar'],cta:'Veja como funciona'},
 offer:{eyebrow:'SOLUÇÃO RANTECH',title:'Comece pelo que seu negócio precisa agora.',body:'Escopo claro, solução sob medida e espaço para evoluir.',items:['Objetivo definido','Entrega responsiva','Acompanhamento próximo'],cta:'Solicite um diagnóstico'},
 comparison:{eyebrow:'TRÊS CAMINHOS',title:'Cada momento pede uma prioridade.',body:'Compare caminhos sem transformar a decisão apenas em preço.',items:['Começar — presença essencial','Crescer — estrutura profissional','Personalizar — solução sob medida'],cta:'Descubra o melhor caminho'},
 case:{eyebrow:'PROJETO REAL',title:'Da necessidade à presença organizada.',body:'Apresente o contexto, a solução e as entregas reais — sem métricas não comprovadas.',items:['Contexto','Solução','Entregas'],cta:'Conheça o projeto'},
 mockup:{eyebrow:'APLICAÇÃO',title:'Design com função em cada tela.',body:'Use o mockup para mostrar uma aplicação real ou identifique claramente quando for conceito.',items:[],cta:'Veja os detalhes'},
 diagram:{eyebrow:'JORNADA DIGITAL',title:'Um caminho simples até o contato.',body:'Cada etapa deve reduzir dúvida e aproximar o cliente da ação.',items:['Descoberta','Confiança','Conversa','Próximo passo'],cta:'Organize sua jornada'},
 cta:{eyebrow:'PRÓXIMO PASSO',title:'Sua empresa já tem uma história. Vamos fazê-la ser vista.',body:'Uma conversa pode revelar oportunidades práticas para fortalecer sua presença digital.',items:[],cta:'Falar com a RanTech'},
};
export function createSlide(family:TemplateFamily='cover'){const d=defaults[family];return {id:uid(),family,variant:'default',theme:'navy' as const,content:{...d,focalX:50,focalY:50}};}
export function createProject(name:string,format:SocialFormat,type:ProjectType,family:TemplateFamily):StudioProject{const slide=createSlide(family);const now=new Date().toISOString();return{id:uid(),name,schemaVersion:1,format,type,slides:[slide],activeSlideId:slide.id,createdAt:now,updatedAt:now};}
export function validateProject(value:unknown){return projectSchema.safeParse(value);}
