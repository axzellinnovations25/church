export function siteImageUrl(path) {
  const cleanPath = String(path || '').replace(/^\/+/, '')
  const encodedPath = cleanPath.split('/').map(encodeURIComponent).join('/')
  const baseUrl = import.meta.env.BASE_URL || '/'
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`

  return `${normalizedBase}${encodedPath}`
}
