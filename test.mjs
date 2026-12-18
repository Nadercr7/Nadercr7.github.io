import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
test('receipts and filter transitions',()=>{
 const payment={validity:{valid:true}},out={},button={dataset:{filter:'AI'},setAttribute(){}},cards=[{dataset:{topic:'AI Python'}},{dataset:{topic:'Analytics'}}]
 const nodes={'#theme':{},'#payment':payment,'output':out}
 const document={querySelector:s=>nodes[s],querySelectorAll:s=>s==='[data-filter]'?[button]:cards,documentElement:{classList:{toggle(){}}}}
 runInNewContext(read('ui.js'),{document,matchMedia:()=>({matches:false})})
 for(const [v,expected] of [[120,'Paid in full'],[100,'Still due $20.00'],[140,'Overpaid $20.00'],[119.99,'Still due $0.01'],[NaN,'Check amount']]){
  payment.valueAsNumber=v;payment.oninput();assert.equal(out.textContent,expected)
 }
 button.onclick();assert.deepEqual(cards.map(c=>c.hidden),[false,true])
})
test('all eight stories and their local assets exist',()=>{
 const cases=[...read('index.html').matchAll(/<a href="(work\/[^"]+\/)" aria-label/g)]
 assert.equal(cases.length,8)
 for(const [,p] of cases){
  const story=read(p+'index.html')
  assert.match(story,/Where it can go wrong/)
  for(const [,src] of story.matchAll(/(?:src|href)="(\.\.\/[^"]+)"/g))assert.ok(existsSync(new URL(p+src.split('#')[0],import.meta.url)),src)
 }
})
