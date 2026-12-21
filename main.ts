import f from'fs'
let p='/input/',i=f.readdirSync(p)[0],r=(f.readFileSync(p+i)+'').split`\n`,k=s=>s.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
f.writeFileSync('/output/'+i.slice(0,-2)+'out',r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join`\n`+'\n')