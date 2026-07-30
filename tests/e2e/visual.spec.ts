import { test } from '@playwright/test';

test('captura visual da biblioteca e do editor',async({page})=>{
 const phase=process.env.VISUAL_PHASE||'current';
 await page.setViewportSize({width:1440,height:960});
 await page.goto('/');
 await page.screenshot({path:`docs/screenshots/sprint2-${phase}-library.png`,fullPage:true});
 await page.getByRole('button',{name:'Criar projeto'}).click();
 const dialog=page.getByRole('dialog',{name:'Criar projeto'});
 await dialog.getByLabel(/Nome do projeto/).fill('Guia visual RanTech');
 await dialog.getByRole('button',{name:'Carrossel'}).click();
 await dialog.getByRole('button',{name:'Educacional'}).click();
 await dialog.getByRole('button',{name:'Criar projeto'}).click();
 await page.screenshot({path:`docs/screenshots/sprint2-${phase}-editor.png`,fullPage:true});
});
