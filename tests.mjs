import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('document structure and JavaScript syntax',()=>{
 assert.ok(html.startsWith('<!doctype html>'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const m of html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g))for(const id of m[1].split(' '))assert.ok(ids.includes(id),'Missing ID: '+id);
 assert.doesNotThrow(()=>new Function(script));
});
const make=(dataset={})=>({dataset,attrs:{},hidden:false,tabIndex:0,textContent:'',style:{setProperty(k,v){this[k]=v}},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,v){this[k]=v},focus(){this.focused=true}});
test('theme and project filters using a minimal DOM mock',()=>{
 let theme=make(),count=make(),filters=['all','web','product'].map(filter=>make({filter})),cards=['web','product','product'].map(kind=>make({kind})),root=make(),store=new Map();
 let doc={documentElement:root,querySelector:q=>q==='#theme'?theme:count,querySelectorAll:q=>q==='[data-filter]'?filters:cards};
 new Function('document','localStorage','matchMedia',script)(doc,{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},()=>({matches:false}));
 assert.equal(root.dataset.theme,'light');
 assert.equal(theme.attrs['aria-pressed'],'false');
 theme.click();
 assert.equal(root.dataset.theme,'dark');assert.equal(store.get('portfolio-theme'),'dark');
 filters[1].click();assert.equal(count.textContent,'1 project');assert.equal(cards.filter(c=>!c.hidden).length,1);
 filters[2].click();assert.equal(count.textContent,'2 projects');assert.equal(filters[2].attrs['aria-pressed'],'true');
});
