import { useSyncExternalStore } from "react"

const desktopEffects = "(width > 768px) and (prefers-reduced-motion: no-preference)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(desktopEffects)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

export function useDesktopEffects() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktopEffects).matches,
    () => false
  )
}
