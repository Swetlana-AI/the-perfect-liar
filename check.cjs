const assert=require('node:assert/strict')
const html=require('fs').readFileSync('index.html','utf8')
const nodes={}
function element(){return {style:{},children:[],set innerHTML(x){this.children=[];this.html=x},append(x){this.children.push(x)},setAttribute(){},close(){},showModal(){}}}
const document={createElement:element,getElementById:id=>nodes[id]??=element()}
const matchMedia=()=>({matches:true}),innerWidth=950,window={scrollTo(){}},localStorage={getItem(){return null},setItem(){}}
eval(html.split('<script>')[1].split('</script>')[0]+`
let cases=0
for(let l=0;l<8;l++){
 let wins=[]
 for(let m=0;m<16;m++){
 let a=[0,1,2,3].filter(i=>m>>i&1)
 if(a.length>2)continue
 render();assert.equal(level,l);cases++
 for(let i of a)$('rules').children[i].onclick()
 if(!a.length){assert.ok($('run').disabled);continue}
 $('run').onclick()
 if(won)wins.push(a)
 }
 console.log(l+1,wins)
 assert.equal(wins.length,1)
 render();for(let i of wins[0])$('rules').children[i].onclick()
 $('run').onclick();$('run').onclick()
}
assert.equal(level,8);assert.equal($('end').hidden,false);restart();assert.equal(level,0)
console.log(cases,'states and restart OK')
`)
let missed=0
for(let i=0;i<256;i++)for(let j=0;j<256;j++){
 const z=i<j?j:i
 assert(z>=i&&z>=j&&(z===i||z===j));assert(i<=255&&j<=255)
 if(z!==255)missed++
}
assert.equal(missed,65025)
