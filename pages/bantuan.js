import { $, acts, grid, heading, page, views } from '../core.js'
import { klinik } from '../data/konten.js'
import { icon, mark } from '../icons.js'

const services=[
  ['https://aduankonten.id','aduankonten.id','Lapor situs dan konten.','Globe'],
  ['https://aduannomor.id','aduannomor.id','Lapor nomor penipuan.','Phone'],
  ['https://iasc.ojk.go.id','iasc.ojk.go.id','Lapor penipuan keuangan.','Landmark'],
  ['tel:129','SAPA 129','Kekerasan pada perempuan dan anak.','HeartHandshake'],
]
const serviceCards=()=>services.map(([url,title,description,symbol])=>`<a class="card official-service" href="${url}"${url.startsWith('https:')?' target="_blank" rel="noopener"':''}>${mark(symbol)}<h3>${title}</h3><p>${description}</p></a>`).join('')
const km=(a,b,c,d)=>{const r=Math.PI/180;return 12742*Math.asin(Math.sqrt(Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2))}
const daftar=pos=>klinik.map(k=>({...k,j:pos&&km(pos.latitude,pos.longitude,k.lat,k.lng)})).sort((a,b)=>a.j-b.j).map(k=>`<div class="card">${mark('MapPin')}<h3>${k.nama}</h3><p>${k.alamat}, ${k.kota}${k.j!=null?` · <b>±${k.j.toFixed(0)} km</b>`:''}</p>${k.telp.map(([l,n,t])=>`<a class="call" href="tel:${n}"><span>${icon('Phone')} ${l}</span><b>${t}</b></a>`).join('')}<a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(k.nama+' '+k.kota)}">Lihat rute</a></div>`).join('')
const maps=q=>'https://www.google.com/maps/search/'+encodeURIComponent(q)
views.bantuan=()=>page('Pusat bantuan','Kamu tidak harus menghadapinya sendirian.',`
  <div class="card urgent">${mark('Headphones')}<h3>Butuh teman bicara sekarang?</h3><p>Healing119 dari Kemenkes memberi dukungan psikologis awal secara gratis.</p><div class="row"><a class="btn" href="tel:119">${icon('Phone')} Telepon 119, pilih 8</a><a class="btn alt" href="https://healing119.id" target="_blank" rel="noopener">healing119.id</a></div></div>
  ${heading('Temukan profesional (psikolog)','MapPin')}<p>Lokasimu hanya dipakai di perangkat ini untuk menghitung jarak.</p><div class="row"><button class="btn" data-act="near">${icon('MapPin')} Gunakan lokasi saya</button><a class="btn alt" id="gmaps" target="_blank" rel="noopener" href="${maps('psikolog klinis terdekat')}">Cari psikolog di Maps</a></div><p class="hint" id="loc" role="status"></p><div class="grid" id="klinik">${daftar()}</div>
  ${heading('Kapan perlu bantuan profesional?','ListChecks')}<div class="card">${['Sulit berhenti walau sudah mencoba','Meminjam uang atau menjual barang untuk bermain','Berbohong soal uang atau waktu','Gelisah atau marah saat tidak bermain'].map(t=>`<label class="check"><input type="checkbox"> ${t}</label>`).join('')}<p class="hint">Ini bukan alat diagnosis. Kalau ada yang cocok, bicarakan dengan psikolog.</p></div>
  ${heading('Langkah yang bisa dilakukan','ClipboardCheck')}${grid([['1. Berhenti deposit','Hapus aplikasi dan blokir situsnya.',null,'Shield'],['2. Amankan uang','Titipkan akses rekening ke orang tepercaya dan hubungi bank.',null,'Wallet'],['3. Ceritakan','Pilih satu orang yang bisa mendengarkan.',null,'MessageCircle'],['4. Temui psikolog','Catat sejak kapan bermain dan apa pemicunya.',null,'HeartHandshake']])}
  ${heading('Untuk keluarga','Users')}${[['Cara memulai obrolan','Pilih waktu tenang. Sampaikan kekhawatiran tanpa menuduh.','MessageCircle'],['Hindari ini','Mempermalukan, mengancam, atau langsung melunasi utang tanpa rencana.','TriangleAlert'],['Jaga diri sendiri','Pendamping juga boleh meminta bantuan.','HeartHandshake']].map(([q,t,symbol])=>`<details class="card"><summary>${icon(symbol)} ${q}</summary><p>${t}</p></details>`).join('')}
  ${heading('Layanan resmi','BadgeCheck')}<div class="grid">${serviceCards()}</div>`)
acts.near=()=>{const m=t=>$('#loc').textContent=t;if(!navigator.geolocation)return m('Browser ini tidak mendukung lokasi. Pakai tombol Maps.');m('Mencari lokasi…');navigator.geolocation.getCurrentPosition(p=>{$('#klinik').innerHTML=daftar(p.coords);$('#gmaps').href=maps('psikolog klinis')+`/@${p.coords.latitude},${p.coords.longitude},13z`;m('Jarak garis lurus dari lokasimu. Daftar baru mencakup Surakarta, jadi untuk kota lain pakai tombol Maps.')},()=>m('Lokasi tidak bisa diakses. Izinkan lokasi atau pakai tombol Maps.'),{timeout:10000})}
