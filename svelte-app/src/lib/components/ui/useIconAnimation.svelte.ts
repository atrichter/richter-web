import { MediaQuery } from 'svelte/reactivity'

export type IconAnimationMode = 'press' | 'hold' | 'pulse' | 'loop'

const ICON_PULSE_MS = 250
const ICON_LOOP_PAUSE_MS = 750

export function useIconAnimation(delay: () => number = () => 0, mode: () => IconAnimationMode = () => 'hold') {
  const reducedMotion = new MediaQuery('(prefers-reduced-motion: reduce)', true)
  let hovered = $state(false)
  let focused = $state(false)
  let playing = $state(false)
  let pressed = $state(false)
  let revealed = false
  const active = $derived(hovered || focused)

  $effect(() => {
    if (reducedMotion.current || (!active && !pressed)) {
      playing = false
      revealed = false
      return
    }

    if (pressed) {
      revealed = true
      playing = true
      return
    }

    const animationMode = mode()
    if (animationMode === 'press') {
      playing = false
      return
    }

    const wait = revealed ? 0 : delay()
    let timer: ReturnType<typeof setTimeout> | undefined

    function start() {
      revealed = true
      playing = true
      if (animationMode === 'hold') return
      timer = setTimeout(stop, ICON_PULSE_MS)
    }

    function stop() {
      playing = false
      if (animationMode === 'loop') timer = setTimeout(start, ICON_LOOP_PAUSE_MS)
    }

    playing = false
    if (wait > 0) timer = setTimeout(start, wait)
    else start()

    return () => clearTimeout(timer)
  })

  return {
    get hovered() {
      return hovered
    },
    get pressed() {
      return pressed
    },
    get motionAllowed() {
      return !reducedMotion.current
    },
    get animate() {
      return (active || pressed) && playing && !reducedMotion.current
    },
    pointerenter(event: PointerEvent) {
      if (event.pointerType !== 'touch') hovered = true
    },
    pointerleave() {
      hovered = false
      pressed = false
    },
    press() {
      if (mode() !== 'hold') pressed = true
    },
    release() {
      pressed = false
    },
    focus(event: FocusEvent) {
      focused = event.target instanceof HTMLElement && event.target.matches(':focus-visible')
    },
    blur() {
      focused = false
      pressed = false
    },
  }
}
