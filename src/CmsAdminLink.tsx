import { Link } from 'react-router'

function getAdminURL() {
  const value = import.meta.env.VITE_CMS_URL?.trim()
  if (!value) return null
  try {
    const url = new URL(value)
    const local = ['localhost', '127.0.0.1'].includes(url.hostname)
    if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) return null
    return `${url.origin}/admin/login`
  } catch {
    return null
  }
}

export default function CmsAdminLink() {
  const url = getAdminURL()
  const classes = 'inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#40553b] underline decoration-[#a8b793] underline-offset-4 hover:text-[#294b3c]'
  if (url) return <a href={url} target="_blank" rel="noopener noreferrer" className={classes}>CMS Admin Login <span aria-hidden="true">↗</span></a>
  return <Link to="/admin-preview" className={classes}>CMS Admin Preview <span aria-hidden="true">↗</span></Link>
}
