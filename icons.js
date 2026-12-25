import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  Accessibility, Activity, ArrowUpRight, BadgeCheck, BookOpen, ChartNoAxesCombined,
  Check, ChevronDown, CircleHelp, ClipboardCheck, FileText, Flag, Globe, GraduationCap,
  HandCoins, Headphones, HeartHandshake, House, ImagePlus, Inbox, Landmark, LayoutGrid,
  LifeBuoy, Link, ListChecks, MapPin,
  Megaphone, Menu, MessageCircle, Newspaper, Phone, Play, ScanSearch, Send,
  Shield, ShieldAlert, ShieldCheck, Smartphone, Sparkles, TriangleAlert, Users,
  Video, Wallet,
} from 'lucide-react'

const icons = {
  Accessibility, Activity, ArrowUpRight, BadgeCheck, BookOpen, ChartNoAxesCombined,
  Check, ChevronDown, CircleHelp, ClipboardCheck, FileText, Flag, Globe, GraduationCap,
  HandCoins, Headphones, HeartHandshake, House, ImagePlus, Inbox, Landmark, LayoutGrid,
  LifeBuoy, Link, ListChecks, MapPin,
  Megaphone, Menu, MessageCircle, Newspaper, Phone, Play, ScanSearch, Send,
  Shield, ShieldAlert, ShieldCheck, Smartphone, Sparkles, TriangleAlert, Users,
  Video, Wallet,
}

const cache = new Map()
export function icon(name) {
  if (!cache.has(name)) {
    cache.set(name, renderToStaticMarkup(createElement(icons[name], {
      className: 'ui-icon', 'aria-hidden': true, focusable: 'false',
    })))
  }
  return cache.get(name)
}

export const mark = name => `<span class="icon-mark">${icon(name)}</span>`
