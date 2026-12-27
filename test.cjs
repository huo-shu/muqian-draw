'use strict'
const {readFileSync}=require('node:fs'),{test}=require('node:test'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto')
const html=readFileSync(__dirname+'/index.html','utf8')
const [logic,ui]=Array.from(html.matchAll(/<script>([\s\S]+?)<\/script>/g),m=>m[1])
const mq=Function('crypto',logic+'\nreturn MQ')(webcrypto)
test('界面脚本可解析，未引用网络资源',()=>{
  new Function(ui)
  assert.doesNotMatch(html,/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|https?:\/\/)\b/)
})
test('表格两列、空行、重名编号和中文奖项',()=>{
  const s=mq.parse('年会','ink','01\t林小禾\r\n\n02\t林小禾  \n03 田青',' 一等奖 1\n 二等 奖 2 ')
  assert.deepEqual(s.names,['01 林小禾','02 林小禾','03 田青'])
  assert.equal(s.awards[1].name,'二等 奖')
})
test('重复、超额、0、非整数、空行名单及不可见字符均报错',()=>{
  for(const [n,p] of [['A\tB\nA B','a 1'],['A','a 2'],['A','a 0'],['A','a 1.1'],['','a 1'],['A\nB','a 1\na 1'],['A\u200b','a 1']])assert.throws(()=>mq.parse('x','red',n,p))
})
test('拒绝尾部偏差值，抽取不改变输入',()=>{
  const list=['A','B','C'],seq=[4294967295,2,0,0]
  assert.deepEqual(mq.draw(list,3,()=>seq.shift()),['C','B','A'])
  assert.deepEqual(list,['A','B','C']);assert.equal(seq.length,0)
})
test('10000 人、分批、跨奖项无重复、整场恢复',()=>{
  const n=Array.from({length:10000},(_,i)=>String(i)),s=mq.parse('活动','blue',n.join('\n'),'一 28\n二 43\n三 9929')
  let pool=mq.pool(s)
  for(let at=0;at<3;at++){
    s.at=at;while(mq.remaining(s)){
      const names=mq.draw(pool,Math.min(12,mq.remaining(s)))
      s.history.push({at,names,time:Date.now()});const chosen=new Set(names);pool=pool.filter(x=>!chosen.has(x))
    }
  }
  assert.equal(mq.pool(s).length,0);assert.equal(new Set(mq.rows(s).map(r=>r[4])).size,10000)
  assert.deepEqual(mq.load(JSON.stringify(s)),s)
})
test('拒绝损坏的记录、错误批次和重复名单',()=>{
 const s=mq.demo();for(const names of [['A001','A002','A002'],['XXX','A002','A003'],['A001'],[]]){
  s.history=[{names,at:0,time:1}];assert.throws(()=>mq.load(JSON.stringify(s)))
 }
 assert.throws(()=>mq.load('{}'))
})
test('CSV 用 BOM，处理公式开头、逗号和引号',()=>{
  const s=mq.parse('=demo','blue','+123\nA,"B"','@a 2')
  s.history.push({at:0,names:s.names,time:1700000000000})
  const csv=mq.csv(s);assert.equal(csv.charCodeAt(0),0xfeff)
  for(const t of ["'=demo","'@a","'+123",'A,""B""'])assert.ok(csv.includes(t))
})
