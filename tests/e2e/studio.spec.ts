import { expect,test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('novo fluxo, painéis, zoom, fullscreen e campos condicionais',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Criar projeto'}).click();
 const dialog=page.getByRole('dialog',{name:'Criar projeto'});
 await dialog.getByRole('button',{name:'Criar projeto'}).click();
 await expect(dialog.getByText('Dê um nome ao projeto para continuar.')).toBeVisible();
 await dialog.getByLabel(/Nome do projeto/).fill('Sprint UX odontologia');
 await dialog.getByRole('button',{name:'Carrossel'}).click();
 await dialog.getByRole('button',{name:'Checklist'}).click();
 await dialog.getByRole('button',{name:'Criar projeto'}).click();
 await expect(page.getByTestId('social-canvas')).toBeVisible();
 await page.getByRole('button',{name:'Adicionar tela'}).click();
 await page.getByRole('button',{name:'Duplicar tela'}).click();
 await expect(page.getByText('3 de 10')).toBeVisible();
 await page.getByRole('button',{name:'Mover para cima'}).click();
 await page.getByRole('button',{name:'Recolher painel de conteúdo'}).click();
 await expect(page.getByRole('button',{name:'Abrir painel de conteúdo'})).toBeVisible();
 await page.getByRole('button',{name:'Abrir painel de conteúdo'}).click();
 await page.getByRole('button',{name:'Recolher painel de telas'}).click();
 await expect(page.getByRole('button',{name:'Abrir painel de telas'})).toBeVisible();
 await page.getByRole('button',{name:'Abrir painel de telas'}).click();
 await page.getByRole('button',{name:'100%'}).click();
 await expect(page.getByRole('status')).toHaveText('100%');
 await page.getByRole('button',{name:'Ajustar à tela'}).click();
 await page.getByRole('button',{name:'Tela cheia'}).click();
 await expect(page.getByRole('dialog',{name:'Preview em tela cheia'})).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(page.getByRole('dialog',{name:'Preview em tela cheia'})).toBeHidden();
 await page.getByLabel('Objetivo visual').selectOption('mockup');
 await expect(page.getByText('Adicionar imagem ou mockup')).toBeVisible();
});

test('salva, reabre, pesquisa, filtra e duplica projeto',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Criar projeto'}).click();
 const dialog=page.getByRole('dialog',{name:'Criar projeto'});
 await dialog.getByLabel(/Nome do projeto/).fill('Projeto persistente');
 await dialog.getByRole('button',{name:'Post'}).click();
 await dialog.getByRole('button',{name:'Criar projeto'}).click();
 const postDownload=page.waitForEvent('download');
 await page.getByRole('button',{name:'Exportar PNG'}).click();
 const postPng=await postDownload;
 const postPngBytes=await readFile((await postPng.path())!);
 expect(postPngBytes.readUInt32BE(16)).toBe(1080);
 expect(postPngBytes.readUInt32BE(20)).toBe(1350);
 await page.getByRole('button',{name:'Salvar'}).click();
 await expect(page.getByText('Projeto salvo.')).toBeVisible();
 await page.reload();
 await expect(page.getByText('Projeto persistente')).toBeVisible();
 await page.getByLabel('Pesquisar projetos').fill('persistente');
 await expect(page.getByText('Projeto persistente')).toBeVisible();
 await page.getByRole('button',{name:'Carrossel',exact:true}).click();
 await expect(page.getByText('Nenhum projeto encontrado.')).toBeVisible();
 await page.getByRole('button',{name:'Todos'}).click();
 await page.getByRole('button',{name:'Duplicar Projeto persistente'}).click();
 await expect(page.getByText('Projeto duplicado.')).toBeVisible();
 await expect(page.getByText('Projeto persistente — cópia')).toBeVisible();
 await expect(page.locator('article.project-card').first()).toContainText('Projeto persistente — cópia');
 page.once('dialog',dialog=>dialog.accept());
 await page.getByRole('button',{name:'Excluir Projeto persistente — cópia'}).click();
 await expect(page.getByText('Projeto persistente — cópia')).toBeHidden();
});

test('projeto legado continua abrindo',async({page})=>{
 await page.goto('/');
 await page.evaluate(async()=>{
  const project={id:'legacy-1',name:'Projeto antigo',schemaVersion:1,format:'feed-portrait',type:'single',slides:[{id:'slide-1',family:'cover',variant:'default',theme:'navy',content:{eyebrow:'LEGADO',title:'Conteúdo preservado',body:'Sem perda de dados.',items:[],cta:'Continuar',focalX:50,focalY:50}}],activeSlideId:'slide-1',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  await new Promise<void>((resolve,reject)=>{const r=indexedDB.open('rantech-content-studio',1);r.onupgradeneeded=()=>r.result.createObjectStore('projects',{keyPath:'id'});r.onsuccess=()=>{const put=r.result.transaction('projects','readwrite').objectStore('projects').put(project);put.onsuccess=()=>resolve();put.onerror=()=>reject(put.error)};r.onerror=()=>reject(r.error)});
 });
 await page.reload();
 await page.getByRole('button',{name:'Abrir'}).click();
 await expect(page.getByTestId('social-canvas')).toContainText('Conteúdo preservado');
});







test('JSON, PNG, story, upload e ponto focal permanecem operacionais',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Criar projeto'}).click();
 const dialog=page.getByRole('dialog',{name:'Criar projeto'});
 await dialog.getByLabel(/Nome do projeto/).fill('Story com mockup');
 const storyButtons=dialog.getByRole('button',{name:'Story'});
 await storyButtons.first().click();
 await storyButtons.last().click();
 await dialog.getByRole('button',{name:'Mockup'}).click();
 await dialog.getByRole('button',{name:'Criar projeto'}).click();
 const imageInput=page.locator('input[type=file][accept="image/png,image/jpeg,image/webp"]');
 await imageInput.setInputFiles({name:'mockup.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9ZQmcAAAAASUVORK5CYII=','base64')});
 await expect(page.getByText('mockup.png')).toBeVisible();
 await expect(page.locator('.media')).toHaveCSS('background-position','50% 50%, 50% 50%');
 const jsonDownload=page.waitForEvent('download');
 await page.getByRole('button',{name:'JSON'}).click();
 const json=await jsonDownload;
 const jsonPath=await json.path();
 expect(jsonPath).toBeTruthy();
 await page.locator('input[type=file][accept*="json"]').setInputFiles(jsonPath!);
 await expect(page.getByText('Projeto importado.')).toBeVisible();
 const pngDownload=page.waitForEvent('download');
 await page.getByRole('button',{name:'Exportar PNG'}).click();
 await pngDownload;
 await expect(page.getByText('PNG exportado.')).toBeVisible();
});
test('Brand System, tema claro e responsividade',async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 await page.goto('/');
 await expect(page.locator('img.app-brand')).toHaveAttribute('src','/brand/logo-horizontal-dark.svg');
 await expect(page.getByText('v1.1.5')).toBeVisible();
 await page.getByRole('button',{name:'Criar projeto'}).click();
 const dialog=page.getByRole('dialog',{name:'Criar projeto'});
 await dialog.getByLabel(/Nome do projeto/).fill('Validação de marca');
 await dialog.getByRole('button',{name:'Claro'}).click();
 await dialog.getByRole('button',{name:'Criar projeto'}).click();
 await page.getByRole('button',{name:'Ajustar à tela'}).click();
 await expect.poll(()=>page.locator('.preview-stage').evaluate(stage=>getComputedStyle(stage).paddingTop)).toBe('32px');
 await expect.poll(()=>page.locator('.preview-stage').evaluate(stage=>Math.abs(stage.scrollTop-Math.max(0,(stage.scrollHeight-stage.clientHeight)/2))<1)).toBeTruthy();
 await expect.poll(()=>page.locator('.canvas-scaler').evaluate((canvas)=>{const stage=canvas.parentElement!;const canvasRect=canvas.getBoundingClientRect();const stageRect=stage.getBoundingClientRect();return Math.abs((canvasRect.left+canvasRect.width/2)-(stageRect.left+stageRect.width/2))<1&&Math.abs((canvasRect.top+canvasRect.height/2)-(stageRect.top+stageRect.height/2))<1})).toBeTruthy();
 await expect(page.getByTestId('social-canvas')).toHaveClass(/theme-light/);
 await expect(page.getByTestId('social-canvas').locator('img.brand-logo')).toHaveAttribute('src','/brand/logo-horizontal-dark.svg');
 await page.getByLabel('Tema').selectOption('navy');
 await expect(page.getByTestId('social-canvas')).toHaveClass(/theme-navy/);
 await expect(page.getByTestId('social-canvas').locator('img.brand-logo')).toHaveAttribute('src','/brand/logo-horizontal-light.svg');
 await page.getByRole('button',{name:'Salvar'}).click();
 await page.setViewportSize({width:900,height:800});
 await page.reload();
 await page.getByRole('button',{name:'Abrir'}).click();
 await expect(page.getByRole('button',{name:'Abrir painel de conteúdo'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Abrir painel de telas'})).toBeVisible();
});
test('exporta carrossel completo em ZIP padronizado',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Criar projeto'}).click();
 const dialog=page.getByRole('dialog',{name:'Criar projeto'});
 await dialog.getByLabel(/Nome do projeto/).fill('Carrossel Estável');
 await dialog.getByRole('button',{name:'Carrossel'}).click();
 await dialog.getByRole('button',{name:'Criar projeto'}).click();
 await page.getByRole('button',{name:'Adicionar tela'}).click();
 await page.getByRole('button',{name:'Adicionar tela'}).click();
 const pending=page.waitForEvent('download');
 await page.getByRole('button',{name:'Exportar projeto em ZIP'}).click();
 const download=await pending;
 expect(download.suggestedFilename()).toBe('carrossel-estavel.zip');
 const path=await download.path();
 const zip=await readFile(path!);
 const text=zip.toString('utf8');
 expect(text).toContain('carrossel-estavel/carrossel-estavel_01-de-03.png');
 expect(text).toContain('carrossel-estavel/carrossel-estavel_03-de-03.png');
 await expect(page.getByText('ZIP exportado.')).toBeVisible();
});