
const fs=require('fs'),path=require('path')
const read=f=>fs.readFileSync(f,'utf8')
const css=read('base.css')+`
#root{overflow-x:clip}
.motion-tools{position:fixed;bottom:14px;right:12px;z-index:38;display:flex;align-items:center;color:white;background:#173d2b;border-radius:32px;box-shadow:0 3px 16px #173d2b35}
.motion-tools button{padding:11px 14px;font:600 13px Arial}
.motion-tools button+button{border-left:1px solid #ffffff50}
@keyframes chefDrift{0%{translate:-5px -10px;rotate:-5deg}50%{translate:10px 14px;rotate:7deg}100%{translate:-5px -10px;rotate:-5deg}}
@keyframes chefBowl{0%,100%{translate:0 -7px;rotate:-5deg}50%{translate:0 9px;rotate:5deg}}
html[data-motion=on] [data-parallax-layer]{animation:chefDrift 5.4s ease-in-out infinite!important}
html[data-motion=on] [data-parallax-layer]:nth-child(4){animation-delay:-2s!important}
html[data-motion=on] [data-parallax-layer]:nth-child(5){animation-delay:-3s!important}
html[data-motion=on] [data-parallax-layer=bowl]{animation:chefBowl 7s ease-in-out infinite!important}
#menu-grid article{animation:rise .55s ease-out}
#home b{transform-origin:left bottom}
#home h1 span{padding-bottom:.09em;margin-bottom:-.09em}
[data-parallax-stage]{will-change:transform}
body.catalog header{position:sticky;background:#f8f5ec}
`
const code=['order.js','Pages.jsx','react-motion.js','App.jsx'].map(read).join('\n')
const compiled=require('@babel/core').transformSync(code,{plugins:[require('@babel/plugin-transform-react-jsx')],babelrc:false,configFile:false,compact:true}).code
const modules={}
for(const [name,file] of Object.entries({react:'react',scheduler:'scheduler','react-dom':'react-dom','react-dom/client':'react-dom-client'})){
 const root=path.dirname(require.resolve(name))
 modules[name]=read(path.join(root,'cjs',file+'.production.js'))
}
const app=`(()=>{const modules={},factories={${Object.entries(modules).map(([name,src])=>JSON.stringify(name)+':function(exports,require){\n'+src+'\n}').join(',')}};
function require(id){if(!modules[id]){modules[id]={};factories[id](modules[id],require)}return modules[id]}
const React=require('react'),ReactDOM=require('react-dom/client'),items=${read('menu.json')};
${compiled}
})();`
const html=read('template.html')
const images={}
for(const file of fs.readdirSync('dist/images').filter(f=>f.endsWith('-840.webp')))images[file.split('-840')[0]]='data:image/webp;base64,'+fs.readFileSync('dist/images/'+file).toString('base64')
const standalone=html.replace(/<link href="https:\/\/fonts[^>]*>/g,'').replace('<link rel="stylesheet" href="site.css">',()=>'<style>'+css+'</style>').replace('<script src="app.js"></script>',()=>'<script>window.chefPhotos='+JSON.stringify(images)+';'+app.replace(/<\/script/gi,'<\\/script')+'</script>')
fs.writeFileSync('HealthyChef.html',standalone)
fs.writeFileSync('HealthyChef-Motion.html',standalone.replace('window.chefPhotos=', 'window.chefMotionDemo=true;window.chefPhotos='))
fs.writeFileSync('dist/app.js',app)
fs.writeFileSync('dist/site.css',css)
fs.writeFileSync('dist/index.html',html)
fs.writeFileSync('dist/menu.html',html.replace(/<title>.*?<\/title>/,'<title>Healthy Chef Menu | Janakpuri</title>'))


