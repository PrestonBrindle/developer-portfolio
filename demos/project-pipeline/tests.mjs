import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const code=script.slice(script.indexOf('const seed='),script.indexOf('let projects=load()'));
const {seed,totals,visible,valid,labor,csvCell,dateValid}=new Function('types','stages',code+';return {seed,totals,visible,valid,labor,csvCell,dateValid}')(['WordPress','Front-end','Accessibility','JavaScript','Other'],['Planned','In progress','Review','Complete']);
test('document structure and script syntax',()=>{
 assert.ok(html.startsWith('<!doctype html>'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 const refs=[...html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)].flatMap(m=>m[1].split(' '));
 for(const ref of refs)assert.ok(ids.includes(ref),'Missing ID: '+ref);
 assert.doesNotThrow(()=>new Function(script));
});
test('sample project totals and contribution',()=>{
 assert.deepEqual(totals(seed()),{count:3,active:3,quarters:192,fees:495000,labor:232000});
 assert.equal(totals(seed()).fees-totals(seed()).labor,263000);
 assert.equal(labor({...seed()[0],quarters:1,rate:3333}),833);
 assert.equal(totals([]).fees,0);
 assert.equal(totals([{...seed()[0],stage:'Complete'}]).active,0);
});
test('search, filter, sort and nonmutating data',()=>{
 const original=seed();
 assert.equal(visible(original,'responsive','','name').length,1);
 assert.equal(visible(original,'','Review','name')[0].id,'3');
 assert.equal(visible(original,'','','fee')[0].id,'1');
 assert.equal(visible(original,'','','hours')[0].id,'1');
 assert.equal(visible([{...original[0],due:''},{...original[1],due:'2027-01-02'}],'','','due')[0].id,'2');
 assert.equal(original[0].id,'1');
});
test('validation and spreadsheet export safety',()=>{
 assert.equal(valid(seed()[0]),true);
 assert.equal(valid({...seed()[0],fee:-1}),false);
 assert.equal(valid({...seed()[0],quarters:1.5}),false);
 assert.equal(valid({...seed()[0],name:' '}),false);
 assert.equal(dateValid('2028-02-29'),true);
 assert.equal(dateValid('2027-02-29'),false);
 assert.equal(dateValid(''),true);
 assert.equal(csvCell('=1+1'),'"\'=1+1"');
 assert.equal(csvCell('a"b'),'"a""b"');
});
