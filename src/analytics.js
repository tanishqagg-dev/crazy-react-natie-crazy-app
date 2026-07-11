export function bootPrivacyAnalytics() {
  if (typeof document === 'undefined') return

  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
  if (!domain || document.querySelector('script[data-portfolio-analytics]')) return

  const script = document.createElement('script')
  script.defer = true
  script.dataset.domain = domain
  script.dataset.portfolioAnalytics = 'plausible'
  script.src = import.meta.env.VITE_PLAUSIBLE_SCRIPT_SRC || 'https://plausible.io/js/script.js'
  document.head.appendChild(script)
}
