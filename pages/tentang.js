import { page, views } from '../core.js'
import { icon } from '../icons.js'

views.tentang=()=>page('Tentang dan FAQ','Jawaban singkat.',[['Apa saja yang bisa dilaporkan?','Situs web, akun media sosial, nomor kontak, dan iklan.','Flag'],['Apakah identitas saya terlihat?','Kamu bisa memilih untuk merahasiakannya.','Shield'],['Bagaimana melacak laporan?','Masukkan nomor tiket di menu Lacak aduan.','ScanSearch'],['Nomor tiket hilang?','Simpan nomornya setelah mengirim laporan.','Inbox']].map(([q,a,symbol])=>`<details class="card"><summary>${icon(symbol)} ${q}</summary><p>${a}</p></details>`).join(''))
