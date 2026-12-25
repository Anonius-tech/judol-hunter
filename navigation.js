import { icon, mark } from './icons.js'

export const pagePath=key=>key==='beranda'?'index.html':`${key}.html`

const navigation=[
  ['beranda','Beranda','House'],
  ['laporan','Laporan','ShieldAlert',[
    ['lapor','Lapor judol','Flag','Kirim tautan atau bukti'],
    ['lacak','Lacak aduan','ScanSearch','Cek status tiketmu'],
  ]],
  ['belajar','Belajar','BookOpen',[
    ['edukasi','Edukasi','GraduationCap','Kenali, tonton, simulasi'],
    ['berita','Berita','Newspaper','Kabar terbaru judol'],
  ]],
  ['bantuan','Bantuan','LifeBuoy'],
  ['lainnya','Lainnya','LayoutGrid',[
    ['tentang','Tentang &amp; FAQ','MessageCircle','Jawaban singkat'],
    ['aksesibilitas','Aksesibilitas','Accessibility','Ukuran huruf dan warna'],
  ]],
]

export const navigationMarkup=()=>`<button id="menu" type="button" aria-label="Menu utama" aria-expanded="false" aria-controls="site-nav">${icon('Menu')}</button>
  <nav id="site-nav" aria-label="Navigasi utama">
    <ul class="nav-tree" role="list">
      ${navigation.map(([key,label,symbol,children])=>children?`<li class="nav-branch">
        <button class="nav-top" type="button" aria-expanded="false" aria-controls="nav-${key}">${icon(symbol)} <span>${label}</span><span class="nav-chevron">${icon('ChevronDown')}</span></button>
        <div class="nav-panel" id="nav-${key}" inert><div class="nav-panel-clip"><ul class="nav-panel-list" role="list">
          ${children.map(([page,title,childSymbol,description])=>`<li><a class="nav-item" href="${pagePath(page)}" data-nav-page="${page}">${mark(childSymbol)}<span><strong>${title}</strong><small>${description}</small></span></a></li>`).join('')}
        </ul></div></div>
      </li>`:`<li><a class="nav-top" href="${pagePath(key)}" data-nav-page="${key}">${icon(symbol)} <span>${label}</span></a></li>`).join('')}
    </ul>
  </nav>`

export function setupNavigation(header){
  const nav=header.querySelector('#site-nav')
  const menu=header.querySelector('#menu')
  const mobileLayout=matchMedia('(max-width:980px)')
  let openButton=null
  nav.inert=mobileLayout.matches

  function setBranch(button,open){
    const panel=header.querySelector(`#${button.getAttribute('aria-controls')}`)
    button.setAttribute('aria-expanded',String(open))
    panel.inert=!open
    panel.classList.toggle('is-open',open)
  }

  function toggleBranch(button){
    if(openButton)setBranch(openButton,false)
    openButton=button
    if(button)setBranch(button,true)
  }

  function toggleMobile(open){
    nav.classList.toggle('open',open)
    nav.inert=mobileLayout.matches&&!open
    menu.setAttribute('aria-expanded',String(open))
    if(!open)toggleBranch(null)
  }

  header.addEventListener('click',event=>{
    if(event.target.closest('#menu')){
      toggleMobile(menu.getAttribute('aria-expanded')!=='true')
      return
    }
    const branch=event.target.closest('button.nav-top')
    if(branch)toggleBranch(branch===openButton?null:branch)
  })

  const closeOutside=event=>{
    if(!nav.contains(event.target)&&!menu.contains(event.target))toggleMobile(false)
    else if(openButton&&!openButton.closest('.nav-branch').contains(event.target))toggleBranch(null)
  }
  document.addEventListener('click',event=>{
    if(!header.contains(event.target))closeOutside(event)
    else if(!event.target.closest('button.nav-top,#menu'))closeOutside(event)
  })
  document.addEventListener('focusin',closeOutside)
  header.addEventListener('keydown',event=>{
    if(event.key!=='Escape')return
    if(openButton){
      const trigger=openButton
      toggleBranch(null)
      trigger.focus()
    }else if(menu.getAttribute('aria-expanded')==='true'){
      toggleMobile(false)
      menu.focus()
    }else return
    event.preventDefault()
  })
  mobileLayout.addEventListener('change',()=>toggleMobile(false))

  return page=>{
    const current=page==='video'?'edukasi':page
    nav.querySelectorAll('[data-nav-page]').forEach(link=>{
      if(link.dataset.navPage===current)link.setAttribute('aria-current',current===page?'page':'true')
      else link.removeAttribute('aria-current')
    })
    nav.querySelectorAll('.nav-branch').forEach(branch=>{
      branch.querySelector('button').classList.toggle('is-current',!!branch.querySelector('[aria-current]'))
    })
  }
}
