const {test}=require('node:test');
const assert=require('node:assert/strict');
const {passportProgress}=require('../apps/web/js/passport-progress');
const restaurants=[{id:0,c:'Italian'},{id:1,c:'Indian'},{id:2,c:'Italian'}];
test('empty passport has zero progress',()=>{
 const p=passportProgress([],restaurants,25);
 assert.equal(p.earned,0);assert.equal(p.visited,0);assert.equal(p.explored.size,0);assert.equal(p.cuisines.length,2);assert.deepEqual(p.history,[]);
});
test('repeat visits count as stamps but not new places or cuisines',()=>{
 const p=passportProgress([{id:0},{id:0},{id:2}],restaurants,25);
 assert.equal(p.earned,3);assert.equal(p.visited,2);assert.deepEqual([...p.explored],['Italian']);
});
test('history sorts newest first without mutating records; ties use latest insertion',()=>{
 const stamps=[{id:0,ts:200},{id:1,ts:100},{id:2,ts:200},{id:0,d:'invalid'}];
 const p=passportProgress(stamps,restaurants,25);
 assert.deepEqual(p.history.map(x=>x.index),[2,0,1,3]);assert.equal(stamps[0].id,0);
});
test('legacy dates and missing catalog entries are supported',()=>{
 const p=passportProgress([{id:99,d:'2026-01-01'},{id:1,ts:0}],restaurants,25);
 assert.equal(p.earned,2);assert.equal(p.visited,1);assert.equal(p.history[0].restaurant,undefined);assert.equal(p.history[1].time,0);
});
test('full passport retains all earned records',()=>{
 const p=passportProgress(Array.from({length:25},()=>({id:0})),restaurants,25);
 assert.equal(p.earned,p.capacity);assert.equal(p.history.length,25);assert.equal(p.visited,1);
});
