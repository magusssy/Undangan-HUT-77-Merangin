document.getElementById('open').addEventListener('click',()=>{
  const c=document.getElementById('cover');c.style.transition='opacity .5s,transform .5s';c.style.opacity='0';c.style.transform='scale(1.01)';
  setTimeout(()=>{c.classList.add('hidden');document.getElementById('main').classList.remove('hidden');window.scrollTo(0,0)},510);
});
const target=new Date(window.APP_CONFIG.eventStart).getTime();
function tick(){const d=Math.max(0,target-Date.now()),v={days:Math.floor(d/86400000),hours:Math.floor(d%86400000/3600000),minutes:Math.floor(d%3600000/60000),seconds:Math.floor(d%60000/1000)};
  Object.keys(v).forEach(k=>document.getElementById(k).textContent=String(v[k]).padStart(2,'0'));
}
tick();setInterval(tick,1000);
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));}
else document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));
document.getElementById('share').addEventListener('click',async()=>{
  const d={title:'Undangan Rapat Paripurna HUT ke-77 Kabupaten Merangin',text:'22 Desember 2026 · 08.30 WIB · Gedung DPRD Kabupaten Merangin',url:location.href};
  try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(location.href);alert('Link undangan disalin.')}}catch(e){}
});
const form=document.getElementById('rsvpForm'),countField=document.getElementById('countField'),statusEl=document.getElementById('status'),send=document.getElementById('send');
document.querySelectorAll('input[name="attendance"]').forEach(r=>r.addEventListener('change',()=>{
  countField.style.display=document.querySelector('input[name="attendance"]:checked').value==='Hadir'?'block':'none';
}));
form.addEventListener('submit',async e=>{
  e.preventDefault();send.disabled=true;send.textContent='MENGIRIM...';statusEl.textContent='Mengirim konfirmasi...';statusEl.style.color='#39566a';
  const payload={name:form.name.value.trim(),agency:form.agency.value.trim(),attendance:form.attendance.value,count:form.count.value,note:form.note.value.trim(),website:form.website.value};
  try{
    const response=await fetch(window.APP_CONFIG.rsvpEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    const result=await response.json();
    if(!response.ok||!result.ok)throw new Error(result.message||'Konfirmasi belum berhasil dikirim.');
    statusEl.textContent=result.message||'Terima kasih. Konfirmasi kehadiran Anda telah tercatat.';statusEl.style.color='#176b45';form.reset();countField.style.display='block';
  }catch(err){statusEl.textContent=err.message||'Terjadi kendala. Silakan coba kembali.';statusEl.style.color='#b42318';}
  finally{send.disabled=false;send.textContent='KIRIM KONFIRMASI';}
});
