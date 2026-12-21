import { MediaQuery } from 'svelte/reactivity'
import type { HTMLAttributes } from 'svelte/elements'

export type IconAnimationMode = 'press' | 'hold' | 'pulse' | 'loop'

const ICON_PULSE_MS = 250
const ICON_LOOP_PAUSE_MS = 750

type InteractionHandlers<T extends HTMLElement> = Pick<
  HTMLAttributes<T>,
  | 'onpointerenter'
  | 'onpointerleave'
  | 'onpointerdown'
  | 'onpointerup'
  | 'onpointercancel'
  | 'onkeydown'
  | 'onkeyup'
  | 'onfocus'
  | 'onblur'
>

export function useIconAnimation(delay: () => number = () => 0, mode: () => IconAnimationMode = () => 'hold') {
  const reducedMotion = new MediaQuery('(prefers-reduced-motion: reduce)', true)
  let hovered = $state(false)
  let focused = $state(false)
  let playing = $state(false)
  let pressed = $state(false)
  let keyboardPressed = $state(false)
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

  function pointerenter(event: PointerEvent) {
    if (event.pointerType !== 'touch') hovered = true
  }

  function release() {
    pressed = false
    keyboardPressed = false
  }

  function pointerleave() {
    hovered = false
    release()
  }

  function press() {
    if (mode() !== 'hold') pressed = true
  }

  function focus(event: FocusEvent) {
    focused = event.target instanceof HTMLElement && event.target.matches(':focus-visible')
  }

  function blur() {
    focused = false
    release()
  }

  function events<T extends HTMLElement>(
    handlers: InteractionHandlers<T>,
    { keys }: { keys: readonly string[] }
  ): InteractionHandlers<T> {
    return {
      onpointerenter(event) {
        pointerenter(event)
        handlers.onpointerenter?.(event)
      },
      onpointerleave(event) {
        pointerleave()
        handlers.onpointerleave?.(event)
      },
      onpointerdown(event) {
        if (event.button === 0) {
          keyboardPressed = false
          press()
        }
        handlers.onpointerdown?.(event)
      },
      onpointerup(event) {
        release()
        handlers.onpointerup?.(event)
      },
      onpointercancel(event) {
        release()
        handlers.onpointercancel?.(event)
      },
      onkeydown(event) {
        if (keys.includes(event.key)) {
          keyboardPressed = true
          press()
        }
        handlers.onkeydown?.(event)
      },
      onkeyup(event) {
        if (keys.includes(event.key)) release()
        handlers.onkeyup?.(event)
      },
      onfocus(event) {
        focus(event)
        handlers.onfocus?.(event)
      },
      onblur(event) {
        blur()
        handlers.onblur?.(event)
      },
    }
  }

  return {
    get hovered() {
      return hovered
    },
    get pressed() {
      return pressed
    },
    get keyboardPressed() {
      return keyboardPressed
    },
    get motionAllowed() {
      return !reducedMotion.current
    },
    get animate() {
      return (active || pressed) && playing && !reducedMotion.current
    },
    pointerenter,
    pointerleave,
    press,
    release,
    focus,
    blur,
    events,
  }
}
