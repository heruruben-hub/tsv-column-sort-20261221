import f from'fs'
let i=f.readdirSync('/input')[0],r=(f.readFileSync('/input/'+i)+'').split('\n'),k=s=>s.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
r.sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b)
f.writeFileSync('/output/'+i.slice(0,-2)+'out',r.join('\n')+'\n')