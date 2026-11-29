'use client'

import { useEffect, useState } from 'react'

export type ImageStatus = 'loading' | 'loaded' | 'error'

/** The images already loaded in this visit: they report 'loaded' from the first render. */
const loadedSources = new Set<string>()

/**
 * Whether an image has finished downloading and decoding, to show it only once
 * it can paint whole. An image already loaded in this visit reports
 * 'loaded' from the first render, so that coming back to a screen never shows
 * its placeholder again.
 */
export function useImageStatus(src: string | undefined): ImageStatus {
  const [state, setState] = useState<{ src?: string; status: ImageStatus }>({ status: 'loading' })

  useEffect(() => {
    if (!src || loadedSources.has(src)) {
      return
    }

    let cancelled = false
    const image = new Image()

    const done = (status: ImageStatus) => {
      if (status === 'loaded') {
        loadedSources.add(src)
      }

      if (!cancelled) {
        setState({ src, status })
      }
    }

    image.src = src

    if (image.complete && image.naturalWidth > 0) {
      done('loaded')
    } else {
      // decode() resolves once it can be painted without a blank frame.
      image
        .decode()
        .then(() => done('loaded'))
        .catch(() => done(image.naturalWidth > 0 ? 'loaded' : 'error'))
    }

    return () => {
      cancelled = true
    }
  }, [src])

  if (!src) {
    return 'loading'
  }

  if (loadedSources.has(src)) {
    return 'loaded'
  }

  return state.src === src ? state.status : 'loading'
}
