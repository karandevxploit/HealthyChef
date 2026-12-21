const fs=require('fs'),{JSDOM}=require('jsdom')
function page(n){return new JSDOM(fs.readFileSync(fs.readdirSync('.').find(x=>x.startsWith('0'+n)&&x.endsWith('desktop'))+'/code.html','utf8')).window.document}
module.exports=page
