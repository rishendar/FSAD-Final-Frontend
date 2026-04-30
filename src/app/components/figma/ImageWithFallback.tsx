import React, { useState } from 'react'

const FALLBACK_IMG_SRC =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false)

  const handleError = () => {
    setDidError(true)
  }

  const { src, alt, style, className, ...rest } = props

  return (
    <img
      src={didError ? FALLBACK_IMG_SRC : src}
      alt={alt}
      className={className}
      style={style}
      {...rest}
      onError={didError ? undefined : handleError}
    />
  )
}
