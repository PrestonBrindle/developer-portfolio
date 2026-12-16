import {test,expect} from '@playwright/test';
const url=process.env.DEMO_URL||'http://127.0.0.1:8000/';
test('project filters and theme persistence', async ({page}) => {
 await page.goto(url); await expect(page.locator('#count')).toHaveText('3 projects');
 await page.getByRole('button',{name:'Web',exact:true}).click();
 await expect(page.locator('#count')).toHaveText('1 project');
 await expect(page.locator('[data-kind]:visible')).toHaveCount(1);
 await page.getByRole('button',{name:'Digital products',exact:true}).click();
 await expect(page.locator('#count')).toHaveText('2 projects');
 const previous=await page.locator('html').getAttribute('data-theme');
 await page.locator('#theme').click(); const next=previous==='dark'?'light':'dark';
 await expect(page.locator('html')).toHaveAttribute('data-theme',next);
 await page.reload(); await expect(page.locator('html')).toHaveAttribute('data-theme',next);
});
test('mobile viewport has no document overflow or page errors',async ({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:320,height:800});await page.goto(url);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);expect(errors).toEqual([]);
});

test('all five consolidated demo routes render',async ({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);const links=page.locator('#demos a[href^="./demos/"]');await expect(links).toHaveCount(5);
 const hrefs=await links.evaluateAll(a=>a.map(x=>x.href));
 for(const href of hrefs){const response=await page.goto(href);expect(response?.ok()).toBe(true);await expect(page.locator('h1')).toBeVisible();}
 expect(errors).toEqual([]);
});
