import { $, acts, grid, heading, page, reveal, signs, sim, views } from '../core.js'
import { icon, mark } from '../icons.js'
import { videoGrid } from '../video-cards.js'

const acc=(a,symbols)=>a.map(([q,t],i)=>`<details class="card"><summary>${icon(symbols[i])} ${q}</summary><p>${t}</p></details>`).join('')
const panels={
pelajari:()=>`${heading('Kenali cirinya','ScanSearch')}${grid(signs)}
  ${heading('Dampaknya','Activity')}${acc([['Keuangan','Uang habis, utang menumpuk, dan kebutuhan pokok terabaikan.'],['Keluarga dan pertemanan','Muncul kebohongan, pertengkaran, dan hilangnya kepercayaan.'],['Pikiran dan tubuh','Sulit tidur, cemas, dan susah fokus belajar atau bekerja.'],['Data pribadi','Rekening dan identitas yang didaftarkan bisa disalahgunakan.']],['Wallet','Users','Activity','Shield'])}
  ${heading('Cara mencegah','ShieldCheck')}${acc([['Batasi akses','Blokir situs, matikan notifikasi promosi, dan jangan klik tautan hadiah.'],['Jaga uang','Pisahkan uang kebutuhan dan jangan meminjam untuk bermain.'],['Cari kegiatan pengganti','Olahraga, organisasi, atau hobi yang mengisi waktu rawan.'],['Berani cerita','Bicara ke orang tepercaya sebelum masalah membesar.']],['Shield','HandCoins','Sparkles','MessageCircle'])}
  ${heading('Mitos atau fakta','CircleHelp')}${acc([['“Sebentar lagi pasti menang”','Mitos. Hasil putaran sebelumnya tidak membuatmu lebih dekat ke kemenangan.'],['“Modal kecil tidak berbahaya”','Mitos. Taruhan kecil yang diulang terus tetap menguras uang.'],['“Bisa menutup kerugian dengan main lagi”','Mitos. Mengejar kerugian biasanya memperbesar kerugian.']],['TriangleAlert','Wallet','Activity'])}`,
tonton:videoGrid,
simulasi:()=>`${heading('Kenapa saldo habis','ChartNoAxesCombined')}<div class="card">${mark('Wallet')}<label>Jumlah putaran: <b id="nv">100</b><input id="sim" type="range" min="10" max="1000" step="10" value="100"></label><div id="out">${sim(100)}</div></div>`}
const tabs=[['pelajari','Pelajari','BookOpen'],['tonton','Tonton','Play'],['simulasi','Coba simulasi','ChartNoAxesCombined']]
const now=()=>Math.max(0,tabs.findIndex(t=>'#'+t[0]==location.hash))
views.edukasi=()=>page('Belajar tentang judol','Baca, tonton, lalu coba simulasinya.',`<div class="seg" style="--i:${now()}"><i></i>${tabs.map(([,l,symbol],i)=>`<button data-act="seg" data-v="${i}" aria-pressed="${i==now()}">${icon(symbol)} ${l}</button>`).join('')}</div><div id="panel">${panels[tabs[now()][0]]()}</div>`)
acts.seg=b=>{const i=+b.dataset.v,k=tabs[i][0];history.replaceState(null,'','#'+k);$('.seg').style.setProperty('--i',i);document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#panel').innerHTML=`<div class="view">${panels[k]()}</div>`;reveal()}
