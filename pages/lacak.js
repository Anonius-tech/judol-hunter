import { $, esc, heading, page, stages, store, views } from '../core.js'
import { icon } from '../icons.js'

const demoTicket='JH-7K3Q-92MD'
const result=t=>{
  const demo=t===demoTicket
  if (!demo&&!store.get('tickets',[]).includes(t)) return '<p class="err">Tiket tidak ditemukan. Periksa kembali nomor dengan format JH-XXXX-XXXX.</p>'
  return `<div class="tracking-panel">
    <p class="tracking-ticket">${demo?'Tiket contoh':'Tiket'} · ${esc(t)}</p>
    <h2>Status: ${demo?'Dalam verifikasi':'Diterima'}</h2>
    ${stages(demo?1:0)}
  </div>`
}

views.lacak=()=>{
  const requested=new URLSearchParams(location.search).get('tiket')?.trim().toUpperCase()||demoTicket
  const ticket=/^JH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(requested)?requested:demoTicket
  return page('Lacak aduan','Masukkan nomor tiket untuk melihat posisi laporanmu.',`
    <form id="ticket-search" class="ticket-search">
      <label for="tk">Nomor tiket</label>
      <div class="row"><input id="tk" value="${ticket}" autocapitalize="characters" spellcheck="false" required>
      <button class="btn" type="submit">${icon('ScanSearch')} Cari tiket</button></div>
    </form>
    <div id="res" aria-live="polite">${result(ticket)}</div>
    ${heading('Laporan di perangkat ini','Inbox')}
    ${store.get('tickets',[]).map(t=>`<p class="card ticket-record">${icon('FileText')} ${esc(t)}</p>`).join('')||'<p>Belum ada laporan.</p>'}`)
}

document.addEventListener('submit',e=>{
  if(e.target.id!=='ticket-search')return
  e.preventDefault()
  $('#res').innerHTML=result($('#tk').value.trim().toUpperCase())
})
