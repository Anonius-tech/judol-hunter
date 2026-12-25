import { icon, mark } from './icons.js'
import logo from './assets/logo.svg'

const file=k=>k=='beranda'?'index.html':k+'.html'
const pageIcons={beranda:'House',lapor:'Flag',lacak:'ScanSearch',edukasi:'BookOpen',berita:'Newspaper',bantuan:'HeartHandshake',tentang:'CircleHelp',aksesibilitas:'Accessibility',video:'Video'}
document.body.innerHTML=`<header><a class="logo" href="index.html"><img src="${logo}" alt="">Judol Hunter</a><button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">${icon('Menu')}</button><nav id="site-nav"></nav></header><main id="app" tabindex="-1"></main><div id="toast" role="status"></div><footer><b>Judol Hunter</b><span>Lapor, lacak, dan kenali judi online</span></footer><div class="dock">${[['beranda','Beranda'],['lapor','Lapor'],['lacak','Lacak'],['edukasi','Edukasi']].map(([h,t])=>`<a href="${file(h)}">${icon(pageIcons[h])}${t}</a>`).join('')}</div>`
export const $=s=>document.querySelector(s)
export const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
export const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}}
export const draft={step:1,dir:1,type:'',url:sessionStorage.getItem('url')||'',files:[],anon:true,ticket:''}
const card=(t,d,h,symbol=pageIcons[h]||'FileText')=>{const content=`${mark(symbol)}<h3>${t}</h3><p>${d}</p>`;return h?`<a class="card" href="${file(h)}">${content}</a>`:`<div class="card">${content}</div>`}
export const grid=a=>`<div class="grid">${a.map(x=>card(...x)).join('')}</div>`
export const heading=(t,symbol,level=2)=>`<h${level} class="icon-heading">${icon(symbol)}<span>${t}</span></h${level}>`
export const page=(t,s,b)=>`<div class="wrap">${heading(t,pageIcons[document.body.dataset.page],1)}<p>${s}</p><br>${b}</div>`
export const signs=[['Janji pasti menang','Ajakan “gacor” atau untung besar.',null,'TriangleAlert'],['Diminta deposit','Setor uang dulu sebelum bermain.',null,'Wallet'],['Tautan menyamar','Pop-up atau pengalihan situs.',null,'Link']]
export const milestones=[['Diterima','Inbox'],['Diverifikasi','ScanSearch'],['Ditindaklanjuti','Send'],['Selesai','BadgeCheck']]
export const stages=n=>`<ol class="tracking-steps" role="list" aria-label="Tahapan pelacakan">${milestones.map(([s,symbol],i)=>{
  const complete=i<n, active=i===n
  return `<li class="${complete?'is-complete':active?'is-current':'is-pending'}"${active?' aria-current="step"':''}><span class="tracking-node">${icon(complete?'Check':symbol)}</span><span class="tracking-copy"><strong>${s}</strong><span>${complete?'Selesai':active?'Tahap saat ini':'Menunggu'}</span></span></li>`
}).join('')}</ol>`

export const views={}
const newsIcons={Kebijakan:'Landmark',Analisis:'ScanSearch',Daerah:'MapPin',Edukasi:'BookOpen'}
export const newsCard=([title,summary,source,date,category,url,cover])=>{
  const symbol=newsIcons[category]||'Newspaper'
  return `<a class="card news" data-c="${category}" href="${url}" target="_blank" rel="noopener">
    <div class="news-cover">
      <span class="news-cover-fallback" aria-hidden="true">${icon(symbol)}</span>
      ${cover?`<img src="${cover}" alt="" loading="lazy" decoding="async"><span class="news-image-label">Ilustrasi</span>`:''}
    </div>
    <div class="news-content">
      <span class="news-category">${icon(symbol)} ${category}</span>
      <h3>${title}</h3><p>${summary}</p><small>${source}, ${date}</small>
    </div>
  </a>`
}
document.addEventListener('error',event=>{
  if(event.target.matches?.('.news-cover img'))event.target.hidden=true
},true)
export const prefs={size:'16px',hc:'',cb:'',...store.get('prefs',{})}
const apply=()=>{document.documentElement.style.fontSize=prefs.size;document.body.className=`${prefs.hc} ${prefs.cb}`}
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';setTimeout(()=>t.className='',1800)}
function count(){document.querySelectorAll('[data-n]').forEach(el=>{const{n,a,b}=el.dataset,s=performance.now(),dec=n.split('.')[1].length
const f=t=>{const p=Math.max(0,Math.min((t-s)/900,1));el.textContent=a+(n*(1-(1-p)**3)).toFixed(dec).replace('.',',')+b;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
export function render(){const k=document.body.dataset.page
$('#app').innerHTML=`<div class="view">${views[k]()}</div>`
$('nav').innerHTML='beranda lapor lacak edukasi berita bantuan tentang aksesibilitas'.split(' ').map(v=>`<a href="${file(v)}" class="${v==k?'on':''}">${v[0].toUpperCase()+v.slice(1)}</a>`).join('')
document.querySelectorAll('.dock a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==file(k)));count();reveal()}
export const acts={
type:b=>{draft.type=b.dataset.v;document.querySelectorAll('.pick').forEach(p=>{p.classList.toggle('on',p==b);p.setAttribute('aria-pressed',p==b)});$('#err').textContent=''},
back:()=>{draft.dir=-1;draft.step--;render()},
go:b=>{draft.dir=-1;draft.step=+b.dataset.v;render()},
drop:b=>{URL.revokeObjectURL(draft.files.splice(+b.dataset.v,1)[0].src);$('#thumbs').innerHTML=thumbs()},
next:()=>{const d=draft,fail=m=>{$('#err').textContent=m;$('.right,.left').animate({translate:['0','-10px','10px','-6px','0']},350)}
if(d.step==1&&!d.type)return fail('Pilih satu jenis dulu.')
if(d.step==2){d.url=$('#url').value.trim()
if(!d.url&&!d.files.length)return fail('Masukkan tautan, akun, atau nomor, atau lampirkan gambar.')
if(d.type=='Situs web'&&d.url&&!/^https?:\/\/\S+\.\S+/.test(d.url))return fail('Tautan belum lengkap. Contoh: https://contoh-situs.com')}
if(d.step==3){const c=()=>Math.random().toString(36).slice(2,6).toUpperCase().padEnd(4,'X');d.ticket=`JH-${c()}-${c()}`;sessionStorage.removeItem('url');store.set('tickets',[...store.get('tickets',[]),d.ticket]);d.files.forEach(f=>URL.revokeObjectURL(f.src));d.files=[]}
d.dir=1;d.step++;render();scrollTo({top:0,behavior:'smooth'})},
copy:()=>navigator.clipboard?.writeText(draft.ticket).then(()=>toast('Nomor disalin'),()=>toast('Gagal menyalin')),
tab:b=>{const i=+b.dataset.v;$('#tab').innerHTML=`<div class="view">${grid([signs,[['Keuangan','Uang habis dan utang menumpuk.'],['Keluarga','Kepercayaan dan hubungan terganggu.'],['Data pribadi','Rekening dan identitas bisa disalahgunakan.']],[['Jangan coba-coba','Hindari mendaftar atau deposit.'],['Blokir dan lapor','Laporkan tautan yang kamu temui.'],['Ajak bicara','Ceritakan ke orang tepercaya.']]][i])}</div>`},
set:b=>{
  const {k,v}=b.dataset
  prefs[k]=v
  store.set('prefs',prefs)
  apply()
  b.closest('[role="group"]').querySelectorAll('[data-act="set"]').forEach(option=>option.setAttribute('aria-pressed',option===b))
  toast('Pengaturan disimpan')
}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)acts[b.dataset.act](b)
const open=!!e.target.closest('#menu')&&!$('nav').classList.contains('open');$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)})
document.addEventListener('change',e=>{if(e.target.id=='anon')draft.anon=e.target.checked
if(e.target.id=='file')addFiles(e.target.files)})
export const thumbs=()=>draft.files.map((f,i)=>`<figure><img src="${f.src}" alt=""><figcaption>${esc(f.name)}</figcaption><button data-act="drop" data-v="${i}" aria-label="Hapus gambar">×</button></figure>`).join('')
function addFiles(list){const all=[...list],ok=all.filter(f=>f.size<=5e6&&/png|jpeg/.test(f.type)).slice(0,3-draft.files.length);draft.files.push(...ok.map(f=>({name:f.name,src:URL.createObjectURL(f)})));$('#thumbs').innerHTML=thumbs();if(ok.length<all.length)toast('Sebagian berkas ditolak')}
document.addEventListener('input',e=>{if(e.target.id=='url'){draft.url=e.target.value;$('#err').textContent=''}})
;['dragover','dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{e.preventDefault();const z=e.target.closest?.('.drop');if(!z)return;z.classList.toggle('over',n=='dragover');if(n=='drop')addFiles(e.dataTransfer.files)}))
const seen=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{seen.unobserve(e.target);e.target.style.opacity='';if(!matchMedia('(prefers-reduced-motion:reduce)').matches)e.target.animate({opacity:[0,1],translate:['0 24px','0 0']},{duration:500,delay:i*70,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})}))
export function reveal(){if(document.body.dataset.page=='lapor')return;document.querySelectorAll('main .card:not(.video-card)').forEach(c=>{c.style.opacity=0;seen.observe(c)})}
addEventListener('DOMContentLoaded',()=>{apply();render()})
export function sim(n){let x=100;const p=[];for(let i=0;i<=40;i++){p.push(`${i*10},${110-x}`);x*=Math.pow(.95,n/40)}return `<svg viewBox="0 0 400 115" style="max-height:200px"><polyline points="${p.join(' ')}" fill="none" stroke="#2563EB" stroke-width="3"/></svg><div class="axis"><span>Mulai</span><span>Putaran ke-${n}</span></div><p>Modal Rp100.000 diperkirakan tersisa <b>Rp${Math.round(x*1000).toLocaleString('id-ID')}</b>.</p><small>Ilustrasi: taruhan 100% saldo per putaran dengan rata-rata pengembalian 95%. Hasil nyata bervariasi.</small>`}
let cat='Semua'
function filter(){const q=$('#cari').value.toLowerCase();document.querySelectorAll('.news').forEach(c=>c.hidden=!(c.querySelector('.news-content').textContent.toLowerCase().includes(q)&&(cat=='Semua'||c.dataset.c==cat)))}
acts.cat=b=>{cat=b.dataset.v;document.querySelectorAll('[data-act=cat]').forEach(x=>x.classList.toggle('sel',x==b));filter()}
document.addEventListener('input',e=>{if(e.target.id=='cari')filter();if(e.target.id=='sim'){$('#nv').textContent=e.target.value;$('#out').innerHTML=sim(+e.target.value)}})
