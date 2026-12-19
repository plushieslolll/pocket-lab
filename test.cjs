const assert = require('node:assert/strict')
const source = require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(source)
const {convert,bits,cols} = new Function(source.split('const $=')[0]+';return {convert,bits,cols}')()
assert.deepEqual(convert(-137,824,false),[-18,103])
assert.deepEqual(convert(-18,103,true),[-144,824])
for (const n of [NaN,1.5,4000000]) assert.equal(convert(n,0,true),null)
assert.equal(bits('755'),'rwxr-xr-x')
for(const s of ['08','888','1234','']) assert.equal(bits(s),null)
for(let n=0;n<512;n++){
 const s=bits(n.toString(8).padStart(3,'0'))
 assert.equal(parseInt([...s].map(c=>c==='-'?0:1).join(''),2),n)
}
const pixels = new Set()
const g = {fillRect:(x,y)=>pixels.add(x+','+y),clearRect:(x,y)=>pixels.delete(x+','+y)}
const c = {getBoundingClientRect:()=>({left:0,top:0,width:160,height:160})}
let erase=false
const draw = new Function('c','g','cols','$','active','let last=null; function draw'+source.split('function draw')[1].split('c.onpointerdown')[0]+';return draw')(c,g,cols,()=>({value:'#123456'}),id=>id==='mirror'||erase)
draw({clientX:5,clientY:5})
draw({clientX:35,clientY:5})
assert.deepEqual(pixels,new Set([0,1,2,3,12,13,14,15].map(x=>x+',0')))
erase=true
draw({clientX:35,clientY:5})
assert.equal(pixels.size,6)
console.log('Portal conversions, all 512 modes, mirrored strokes and erasing passed.')
