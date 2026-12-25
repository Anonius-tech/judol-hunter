import { grid, heading, milestones, newsCard, signs, views } from '../core.js'
import { news } from '../data/konten.js'
import { mark } from '../icons.js'

views.beranda=()=>`<section class="hero">${heading('Lihat judi online? Laporkan.','ShieldAlert',1)}<p>Tiga langkah, identitas bisa dirahasiakan, status bisa dilacak.</p><div class="row"><input id="quick" placeholder="Tempel tautan situs, akun, atau nomor" aria-label="Tautan"><button class="btn" data-act="quick">Laporkan</button></div></section>
  <div class="wrap"><div class="grid">${[[286.84,'Rp',' T','Perputaran dana 2025 (PPATK)','Wallet'],[1.74,'',' juta','Konten ditangani, 1 Jan sampai 29 Nov 2026','ShieldCheck'],[2.09,'',' juta','Konten ditangani pada 2025','FileText']].map(([v,a,b,l,symbol])=>`<div class="card">${mark(symbol)}<div class="num" data-n="${v}" data-a="${a}" data-b="${b}">${a}${String(v).replace('.',',')}${b}</div>${l}</div>`).join('')}</div>
  ${heading('Mau apa hari ini?','Sparkles')}${grid([['Laporkan','Kirim tautan atau gambar','lapor'],['Lacak aduan','Cek pakai nomor tiket','lacak'],['Kenali judol','Pelajari ciri-cirinya','edukasi'],['Temukan psikolog','Cari bantuan profesional','bantuan']])}
  ${heading('Setelah kamu melapor','ListChecks')}${grid(milestones.map(([n,symbol],i)=>[`${i+1}. ${n}`,['Kamu mendapat tiket.','Bukti diperiksa.','Ke instansi terkait.','Hasil bisa dilihat.'][i],null,symbol]))}
  ${heading('Kenali cirinya','ScanSearch')}${grid(signs)}
  ${heading('Berita terbaru','Newspaper')}<div class="grid">${news.slice(-3).map(newsCard).join('')}</div></div>`
