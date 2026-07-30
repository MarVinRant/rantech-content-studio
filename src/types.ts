export type SocialFormat = 'feed-portrait' | 'feed-square' | 'story';
export type ProjectType = 'single' | 'carousel' | 'stories';
export type ThemeName = 'navy' | 'light';
export type TemplateFamily = 'cover'|'educational'|'checklist'|'process'|'offer'|'comparison'|'case'|'mockup'|'diagram'|'cta';
export type SlideContent = { eyebrow:string; title:string; body:string; items:string[]; cta:string; image?:string; imageName?:string; focalX:number; focalY:number; evidence?:string };
export type Slide = { id:string; family:TemplateFamily; variant:string; theme:ThemeName; content:SlideContent };
export type StudioProject = { id:string; name:string; schemaVersion:1; format:SocialFormat; type:ProjectType; slides:Slide[]; activeSlideId:string; createdAt:string; updatedAt:string };
export const FORMAT_SIZES: Record<SocialFormat,{width:number;height:number;label:string}> = {
  'feed-portrait':{width:1080,height:1350,label:'Feed vertical'},
  'feed-square':{width:1080,height:1080,label:'Feed quadrado'},
  story:{width:1080,height:1920,label:'Story'},
};
