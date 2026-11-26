import test from 'node:test';
import assert from 'node:assert/strict';
import {seededWords,uniformInt,weightedPick,shuffle,splitTeams,UINT32_RANGE} from '../random.js';
test('seed produces repeatable sequences',()=>{const a=seededWords('fate|1'),b=seededWords('fate|1');assert.deepEqual(Array.from({length:30},a),Array.from({length:30},b));assert.notEqual(seededWords('fate|1')(),seededWords('fate|2')())});
test('uniform sampler rejects biased tail',()=>{let a=[UINT32_RANGE-1,6],trace=[];assert.equal(uniformInt(()=>a.shift(),3,trace),0);assert.deepEqual(trace,[UINT32_RANGE-1,6]);assert.throws(()=>uniformInt(()=>0,0))});
test('weighted ticket interval boundaries',()=>{let items=[{name:'A',weight:3},{name:'B',weight:7}];assert.equal(weightedPick(items,()=>2).item.name,'A');assert.equal(weightedPick(items,()=>3).item.name,'B');assert.equal(weightedPick(items,()=>9).ticket,10)});
test('seeded weighted sample approximates given probabilities',()=>{let items=[{name:'A',weight:1},{name:'B',weight:3}];let next=seededWords('distribution-test'),count=0;for(let i=0;i<20000;i++)if(weightedPick(items,next).index===0)count++;assert.ok(count>4700&&count<5300,count)});
test('shuffle preserves items and groups differ by at most one',()=>{let list=Array.from({length:11},(_,i)=>i);assert.deepEqual(shuffle(list,seededWords('shuffle')).sort((a,b)=>a-b),list);let groups=splitTeams(list,3,seededWords('groups'));assert.deepEqual(groups.flat().sort((a,b)=>a-b),list);assert.equal(Math.max(...groups.map(g=>g.length))-Math.min(...groups.map(g=>g.length)),1)});
