import { forwardRef, type AnchorHTMLAttributes } from 'react'
import { Link as RouterLink } from 'react-router-dom'

type CompatLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
  prefetch?: boolean
  replace?: boolean
  scroll?: boolean
}

const Link = forwardRef<HTMLAnchorElement, CompatLinkProps>(
  ({ href, prefetch: _prefetch, scroll: _scroll, replace, ...props }, ref) => (
    <RouterLink ref={ref} to={href} replace={replace} {...props} />
  ),
)

Link.displayName = 'NextLinkCompat'

export default Link
