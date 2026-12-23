import assert from 'node:assert/strict'
import {convert as f,qr} from './tools.ts'
assert.equal(f(0,'{ "a":1 }',true),'{"a":1}')
for(const n of [1,2])assert.equal(f(n,f(n,'Hai 🌍 &'),true),'Hai 🌍 &')
assert.equal(f(3,'').length,36)
assert.equal(f(4,'').length,24)
assert.match(await qr('Hai'),/^data:image\/png/)
assert.equal(f(6,f(6,'#00ff01'),true),'#00ff01')
assert.throws(()=>f(6,'256,0,0',true))
assert.equal(f(7,'hello'),'HELLO')
assert.equal(f(8,'  a b '),'2')
assert.equal(f(9,f(9,'0'),true),'0')
console.log('10 tools OK')
