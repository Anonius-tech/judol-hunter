import { heading, page, prefs, stages, views } from '../core.js'
import { icon } from '../icons.js'

const groups=[
  ['Ukuran huruf','size','FileText',[['14px','Kecil'],['16px','Normal'],['19px','Besar']]],
  ['Kontras','hc','Accessibility',[['','Normal'],['hc','Tinggi']]],
  ['Mode buta warna','cb','Activity',[['','Normal'],['rg','Merah-hijau'],['by','Biru-kuning'],['mono','Monokrom']]],
]

views.aksesibilitas=()=>page('Aksesibilitas','Berlaku di semua halaman.',groups.map(([title,key,symbol,options])=>`
  ${heading(title,symbol)}
  <div class="row pref-options" role="group" aria-label="${title}">
    ${options.map(([value,label])=>`<button type="button" class="btn alt" data-act="set" data-k="${key}" data-v="${value}" aria-pressed="${prefs[key]===value}">${icon('Check')}<span>${label}</span></button>`).join('')}
  </div>`).join('')+heading('Contoh status','ListChecks')+stages(1))
