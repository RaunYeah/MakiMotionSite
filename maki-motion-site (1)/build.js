const fs=require('fs'),crypto=require('crypto');
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/ipa',{recursive:true});
fs.cpSync('assets','dist/assets',{recursive:true});
for(const f of ['index.html','layouts.html','features.html','download.html','style.css','app.js'])fs.copyFileSync(f,'dist/'+f);
const txt=fs.readFileSync('updates.txt','utf8').replace(/\r/g,'');
const site=(txt.match(/^site:\s*(\S+)/m)||[])[1]||'';
const install=(txt.match(/^install:[ \t]*(\S+)/m)||[])[1]||'';
const notes=txt.split(/^---$/m).slice(1).join('---').trim();
const ipa=fs.readdirSync('ipa').filter(f=>f.toLowerCase().endsWith('.ipa'))
  .sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).pop();
let out={file:null,install,notes,site:site.replace(/\/$/,'')};
if(ipa){
  fs.copyFileSync('ipa/'+ipa,'dist/ipa/'+ipa);
  out.file='ipa/'+encodeURIComponent(ipa);
  out.version=(ipa.match(/\d+(\.\d+)*/)||['new'])[0];
  out.id=crypto.createHash('sha256').update(fs.readFileSync('ipa/'+ipa)).update(notes).digest('hex');
}
fs.writeFileSync('dist/version.json',JSON.stringify(out));
