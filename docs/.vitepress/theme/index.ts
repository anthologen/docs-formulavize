import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import * as Swetrix from 'swetrix'
import './custom.css'
import { SWETRIX_PROJECT_ID } from '../swetrix'

export default {
  extends: DefaultTheme,
  enhanceApp() {
    // Every page is prerendered, so this also runs under node at build time.
    if (typeof window === 'undefined') return
    Swetrix.init(SWETRIX_PROJECT_ID)
    // The pageview payload carries only the path, and all Formulavize sites
    // report into this one project, so tag which site this is.
    void Swetrix.trackViews({
      callback: (payload) => ({ ...payload, meta: { site: 'docs' } }),
    }).catch(() => undefined)
    Swetrix.trackErrors()
  },
} satisfies Theme
