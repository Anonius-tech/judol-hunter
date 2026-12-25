import { page, views } from '../core.js'
import { videoGrid } from '../video-cards.js'

views.video=()=>page('Video edukasi','Pilih video untuk ditonton.',videoGrid())
