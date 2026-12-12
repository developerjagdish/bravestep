import assert from 'node:assert/strict';
import {test} from 'node:test';
import {Readable} from 'node:stream';
import {coachHandler} from '../server/coach.mjs';
async function call(body,generate,origin='http://localhost:3000'){
  const req=Object.assign(Readable.from([JSON.stringify(body)]),{method:'POST',socket:{remoteAddress:'127.0.0.1'},headers:{host:'localhost:3000',origin,'content-type':'application/json'}});
  const res={writeHead(status){this.status=status},end(text){this.data=JSON.parse(text)}};
  await coachHandler(generate)(req,res);
  return res;
}
const q={task:'quest',level:1};
test('missing server key disables the route',async()=>assert.equal((await call(q,null)).status,503));
test('reject other origins',async()=>assert.equal((await call(q,()=>'', 'https://example.org')).status,403));
test('invalid inputs stay local',async()=>assert.equal((await call({...q,level:-1},()=>null)).status,400));
test('validate the generated quest',async()=>assert.equal((await call(q,()=>'{ }')).status,502));
test('send chat to a fake model without the welcome turn',async()=>{
  const res=await call({task:'chat',history:[{role:'model',text:'Hi'}],message:'Hello'},async turns=>turns[0].parts[0].text);
  assert.equal(res.data.text,'Hello');
});
