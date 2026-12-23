const local=require('./dist/version.json');
(async()=>{
  if(!local.file) return console.log('No IPA yet');
  if(!local.site||local.site.includes('YOUR-SITE')) throw Error('Set site: in updates.txt');
  for(let i=0;i<60;i++){
    const live=await fetch(`${local.site}/version.json?t=${Date.now()}`).then(r=>r.json()).catch(()=>({}));
    if(live.id===local.id){
      const r=await fetch(process.env.DISCORD_WEBHOOK,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({allowed_mentions:{parse:[]},embeds:[{
          title:`Maki Motion ${local.version} is out`,url:local.site,color:0x2be66a,
          description:`${local.notes.slice(0,3500)}\n\n**[Download the IPA](${local.site}/${local.file})**\n[Website](${local.site})`,
          thumbnail:{url:local.site+'/assets/logo.jpg'}}]})});
      if(!r.ok) throw Error('Discord error '+r.status);
      return console.log('Announced');
    }
    await new Promise(s=>setTimeout(s,15000));
  }
  throw Error('Netlify did not show the new version within 15 minutes');
})().catch(e=>{console.error(e.message);process.exit(1)});
