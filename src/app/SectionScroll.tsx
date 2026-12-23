"use client"

import { useEffect } from "react"

const SWIPE_PX = 32
const WHEEL_PX = 12
const WHEEL_IDLE_MS = 160
const EDGE_PX = 2
const EXTRA_PAGE_RATIO = 0.2
const TRANSITION_MS = 800
const SHORT_TRANSITION_MS = 380
const MAX_FRAME_MS = 34

function useSectionScroll() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"))
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let lastWheel = 0
    let wheelDistance = 0
    let wheelHandled = false
    let start: Touch | undefined
    let swiped = false

    function cancel() {
      cancelAnimationFrame(frame)
      frame = 0
    }

    function move(direction: number) {
      const from = window.scrollY
      const height = document.documentElement.clientHeight

      const stops = sections.flatMap((section) => {
        const rect = section.getBoundingClientRect()
        return rect.height > height * (1 + EXTRA_PAGE_RATIO) || section === sections.at(-1)
          ? [rect.top, rect.bottom - height]
          : [rect.top]
      })

      const distances = stops
        .map((stop) => stop * direction)
        .filter((distance) => distance > EDGE_PX)

      if (!distances.length) return
      const nearest = Math.min(...distances)
      const distance = (nearest > height * (1 + EXTRA_PAGE_RATIO) ? height : nearest) * direction

      const duration = reduced.matches ? SHORT_TRANSITION_MS : TRANSITION_MS
      let elapsed = 0
      let previous: number | undefined

      function step(now: number) {
        if (previous !== undefined) elapsed += Math.min(now - previous, MAX_FRAME_MS)
        previous = now
        const progress = Math.min(1, elapsed / duration)
        const eased = (1 - Math.cos(Math.PI * progress)) / 2
        window.scrollTo({ top: from + distance * eased, behavior: "instant" })
        frame = progress < 1 ? requestAnimationFrame(step) : 0
      }

      frame = requestAnimationFrame(step)
    }

    function nativeScroll(event: Event) {
      return (
        (window.visualViewport?.scale ?? 1) !== 1 ||
        (event.target instanceof Element &&
          event.target.closest("textarea, input, select, [contenteditable]"))
      )
    }

    function onWheel(event: WheelEvent) {
      if (
        !event.cancelable ||
        event.ctrlKey ||
        nativeScroll(event) ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)
      )
        return
      event.preventDefault()
      if (
        event.timeStamp - lastWheel > WHEEL_IDLE_MS ||
        Math.sign(event.deltaY) !== Math.sign(wheelDistance)
      ) {
        wheelDistance = 0
        wheelHandled = false
      }
      lastWheel = event.timeStamp
      if (frame) return
      if (
        wheelHandled &&
        event.deltaMode === WheelEvent.DOM_DELTA_PIXEL &&
        Math.abs(event.deltaY) < WHEEL_PX
      )
        return
      wheelDistance += event.deltaY
      if (
        event.deltaMode === WheelEvent.DOM_DELTA_PIXEL &&
        Math.abs(wheelDistance) < WHEEL_PX
      )
        return
      wheelHandled = true
      move(Math.sign(wheelDistance))
    }

    function onStart(event: TouchEvent) {
      start =
        event.touches.length === 1 && !nativeScroll(event)
          ? event.touches[0]
          : undefined
      swiped = false
    }

    function onPointerDown(event: PointerEvent) {
      if (
        event.pointerType !== "touch" ||
        (event.target instanceof Element &&
          event.target.closest("a, button, input, textarea"))
      )
        cancel()
    }

    function onMove(event: TouchEvent) {
      if (!start || event.touches.length !== 1 || !event.cancelable) return
      const touch = event.touches[0]
      const dy = start.clientY - touch.clientY
      if (!swiped && Math.abs(dy) <= Math.abs(start.clientX - touch.clientX))
        return
      event.preventDefault()
      if (swiped || frame || Math.abs(dy) < SWIPE_PX) return
      swiped = true
      move(Math.sign(dy))
    }

    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("touchstart", onStart, { passive: true })
    window.addEventListener("touchmove", onMove, { passive: false })
    window.addEventListener("keydown", cancel)
    window.addEventListener("pointerdown", onPointerDown)
    return () => {
      cancel()
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchstart", onStart)
      window.removeEventListener("touchmove", onMove)
      window.removeEventListener("keydown", cancel)
      window.removeEventListener("pointerdown", onPointerDown)
    }
  }, [])
}

export function SectionScroll() {
  useSectionScroll()
  return null
}
