import { $, acts, draft, esc, grid, heading, milestones, newsCard, render, signs, views } from '../core.js'
import { news } from '../data/konten.js'
import { icon, mark } from '../icons.js'
import './lapor.js'

const types=[['Situs web','Globe'],['Media sosial','MessageCircle'],['Nomor kontak','Phone'],['Iklan','Megaphone']]
let selectedType='', attachment=null, quickUrl=''
const homeTitle=document.title

const attached=()=>attachment?`<div class="quick-file">
  ${mark('ImagePlus')}<div class="quick-file-text"><strong title="${esc(attachment.name)}">${esc(attachment.name)}</strong><small>Gambar terlampir</small></div>
  <button type="button" class="quick-remove" data-act="quickRemove" aria-label="Hapus gambar terlampir">×</button>
</div>`:''
const quickHero=()=>`<section class="hero home-hero" aria-labelledby="home-title">
  <svg class="hero-rings" viewBox="0 0 500 500" fill="none" aria-hidden="true">
    <circle cx="335" cy="222" r="246"/><circle cx="335" cy="222" r="168"/><circle cx="335" cy="222" r="84"/>
  </svg>
  <div class="hero-content">
    <h1 id="home-title">Lihat judi online? Laporkan.</h1>
    <p class="hero-lead">Tiga langkah, identitas bisa dirahasiakan, status bisa dilacak.</p>
    <form id="quick-report" aria-describedby="quick-hint">
      <div class="quick-bar">
        <div class="quick-evidence${attachment?' has-attachment':''}${quickUrl?' has-link':''}">
          ${icon('Link')}
          <input id="quick" value="${esc(quickUrl)}" placeholder="Tempel tautan situs, akun, atau nomor" aria-label="Tautan, akun, atau nomor" autocomplete="off">
          <div id="quick-attachment">${attached()}</div>
        </div>
        <div class="quick-actions">
          <input id="quick-image" type="file" accept="image/jpeg,image/png" hidden>
          <button type="button" id="quick-choose" class="btn alt" data-act="quickChoose">${icon('ImagePlus')} <span>${attachment?'Ganti gambar':'Tambah gambar'}</span></button>
          <button class="btn" type="submit">${icon('Send')} Laporkan</button>
        </div>
      </div>
      <p id="quick-hint">Gambar berupa tangkapan layar JPG atau PNG, maksimal 5 MB. Tutup data pribadimu sebelum mengunggah.</p>
      <p id="quick-status" role="status"></p>
      <div class="quick-types" role="group" aria-label="Jenis laporan">
        ${types.map(([label,symbol])=>`<button type="button" data-act="quickType" data-v="${label}" aria-pressed="${label===selectedType}">${icon(symbol)} ${label}</button>`).join('')}
      </div>
    </form>
  </div>
</section>`

views.beranda=()=>`${quickHero()}
  <div class="wrap"><div class="grid">${[[286.84,'Rp',' T','Perputaran dana 2025 (PPATK)','Wallet'],[1.74,'',' juta','Konten ditangani, 1 Jan sampai 29 Nov 2026','ShieldCheck'],[2.09,'',' juta','Konten ditangani pada 2025','FileText']].map(([v,a,b,l,symbol])=>`<div class="card">${mark(symbol)}<div class="num" data-n="${v}" data-a="${a}" data-b="${b}">${a}${String(v).replace('.',',')}${b}</div>${l}</div>`).join('')}</div>
  ${heading('Mau apa hari ini?','Sparkles')}${grid([['Laporkan','Kirim tautan atau gambar','lapor'],['Lacak aduan','Cek pakai nomor tiket','lacak'],['Kenali judol','Pelajari ciri-cirinya','edukasi'],['Temukan psikolog','Cari bantuan profesional','bantuan']])}
  ${heading('Setelah kamu melapor','ListChecks')}${grid(milestones.map(([n,symbol],i)=>[`${i+1}. ${n}`,['Kamu mendapat tiket.','Bukti diperiksa.','Ke instansi terkait.','Hasil bisa dilihat.'][i],null,symbol]))}
  ${heading('Kenali cirinya','ScanSearch')}${grid(signs)}
  ${heading('Berita terbaru','Newspaper')}<div class="grid">${news.slice(-3).map(newsCard).join('')}</div></div>`

function updateAttachment(message){
  const evidence=$('.quick-evidence')
  evidence.classList.toggle('has-attachment',!!attachment)
  evidence.classList.toggle('has-link',!!$('#quick').value.trim())
  $('#quick-attachment').innerHTML=attached()
  $('#quick-choose span').textContent=attachment?'Ganti gambar':'Tambah gambar'
  $('#quick-status').textContent=message
}

acts.quickChoose=()=>$('#quick-image').click()
acts.quickRemove=()=>{
  attachment=null
  $('#quick-image').value=''
  updateAttachment('Gambar dihapus.')
  $('#quick-choose').focus()
}
acts.quickType=button=>{
  selectedType=selectedType===button.dataset.v?'':button.dataset.v
  document.querySelectorAll('[data-act="quickType"]').forEach(option=>option.setAttribute('aria-pressed',option.dataset.v===selectedType))
}

document.addEventListener('change',event=>{
  if(event.target.id!=='quick-image')return
  const file=event.target.files[0]
  event.target.value=''
  if(!file)return
  if(!['image/jpeg','image/png'].includes(file.type)||file.size>5e6){
    $('#quick-status').textContent='Pilih gambar JPG atau PNG dengan ukuran maksimal 5 MB.'
    return
  }
  attachment=file
  updateAttachment(`Gambar ${file.name} terlampir.`)
})

function showPage(report){
  document.body.dataset.page=report?'lapor':'beranda'
  document.title=report?'Judol Hunter: Lapor':homeTitle
  render()
  $('#app').focus({preventScroll:true})
  scrollTo({top:0,behavior:'instant'})
}

document.addEventListener('submit',event=>{
  if(event.target.id!=='quick-report')return
  event.preventDefault()
  quickUrl=$('#quick').value.trim()
  draft.files.forEach(file=>URL.revokeObjectURL(file.src))
  Object.assign(draft,{
    step:selectedType?2:1,dir:1,type:selectedType,url:quickUrl,anon:true,ticket:'',
    files:attachment?[{name:attachment.name,src:URL.createObjectURL(attachment)}]:[],
  })
  history.pushState({quickReport:true},'','lapor.html')
  showPage(true)
})

addEventListener('popstate',event=>{
  if(draft.step===4){
    attachment=null
    quickUrl=''
    selectedType=''
  }
  showPage(event.state?.quickReport===true)
})
