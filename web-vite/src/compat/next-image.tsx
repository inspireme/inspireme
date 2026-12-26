import { forwardRef, type ImgHTMLAttributes } from 'react'

type CompatImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  fill?: boolean
  priority?: boolean
  unoptimized?: boolean
}

const Image = forwardRef<HTMLImageElement, CompatImageProps>(
  ({ fill = false, priority = false, unoptimized: _unoptimized, style, ...props }, ref) => (
    <img
      ref={ref}
      {...props}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      style={
        fill
          ? { position: 'absolute', inset: 0, width: '100%', height: '100%', ...style }
          : style
      }
    />
  ),
)

Image.displayName = 'NextImageCompat'

export default Image
