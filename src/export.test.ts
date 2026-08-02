import { beforeEach,describe,expect,it,vi } from 'vitest';
import { toPng } from 'html-to-image';
import { buildZip,captureNode,imageFilename,slugify } from './export';
import { createProject } from './models';

vi.mock('html-to-image',()=>({toPng:vi.fn(async()=>"data:image/png;base64,AA==")}));

describe('exportação',()=>{
 beforeEach(()=>{Object.defineProperty(document,'fonts',{configurable:true,value:{ready:Promise.resolve()}});vi.clearAllMocks()});
 it('padroniza slug e nomes de PNG',()=>{const project=createProject('Clínica São João','feed-portrait','carousel','cover');project.slides.push({...project.slides[0],id:'slide-2'});expect(slugify(project.name)).toBe('clinica-sao-joao');expect(imageFilename(project,0)).toBe('clinica-sao-joao_01-de-02.png');expect(imageFilename(project,1)).toBe('clinica-sao-joao_02-de-02.png')});
 it('captura tema Light com a mesma superfície do preview',async()=>{const project=createProject('Light','feed-square','single','cover');project.slides[0].theme='light';const node=document.createElement('div');Object.defineProperties(node,{offsetWidth:{value:1080},offsetHeight:{value:1080}});await captureNode(node,project,0);expect(toPng).toHaveBeenCalledWith(node,expect.objectContaining({backgroundColor:'#f7f9fc',width:1080,height:1080,style:{transform:'none'}}))});
 it.each([['feed-portrait',1080,1350],['feed-square',1080,1080],['story',1080,1920]] as const)('captura todos os formatos no tamanho nativo: %s',async(format,width,height)=>{const project=createProject('Formato',format,'single','cover');const node=document.createElement('div');Object.defineProperties(node,{offsetWidth:{value:width},offsetHeight:{value:height}});await captureNode(node,project,0);expect(toPng).toHaveBeenLastCalledWith(node,expect.objectContaining({width,height,style:{transform:'none'}}))});
 it('gera ZIP válido com pasta e arquivos',()=>{const zip=buildZip([{path:'projeto/projeto_01-de-01.png',data:Uint8Array.from([1,2,3])}]);expect(Array.from(zip.slice(0,4))).toEqual([0x50,0x4b,0x03,0x04]);expect(new TextDecoder().decode(zip)).toContain('projeto/projeto_01-de-01.png')});
});