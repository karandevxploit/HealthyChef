const fs=require('fs'),sharp=require('sharp')
fs.mkdirSync('dist/images',{recursive:true})
async function run(){
 for(const [prefix,limit] of [['01',21],['02',9]]){
 const dir=fs.readdirSync('.').find(x=>x.startsWith(prefix)&&x.endsWith('desktop'))
 for(let i=prefix==='01'?0:8;i<=limit;i++){
 const data=i?fs.readFileSync(dir+'/images/image_'+i+'.png'):Buffer.from(fs.readFileSync(dir+'/code.html','utf8').match(/base64,([^"]+)/)[1],'base64')
 for(const w of [360,840]){
 const dest='dist/images/'+prefix+'-'+i+'-'+w+'.webp'
 if(!fs.existsSync(dest))await sharp(data).resize(w).webp({quality:82}).toFile(dest)
 }
 }
 }
}
run()
