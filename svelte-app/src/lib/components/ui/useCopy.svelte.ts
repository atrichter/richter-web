import { tick } from 'svelte'

const DEFAULT_COPY_RESET_MS = 2500
const COPY_HOLD_CHECK_MS = 250
const COPY_MAX_HOLD_MS = 10000

export function useCopy(
  value: string | (() => string),
  options: { resetAfter?: number; keepWhile?: () => boolean } = {}
) {
  let status = $state<'idle' | 'copied' | 'error'>('idle')
  let message = $state('')
  let timer: ReturnType<typeof setTimeout> | undefined
  let mounted = true
  let attempt = 0

  $effect(() => {
    return () => {
      mounted = false
      clearTimeout(timer)
    }
  })

  async function copy() {
    const current = ++attempt
    let result: 'copied' | 'error'
    const text = typeof value === 'function' ? value() : value
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
      await navigator.clipboard.writeText(text)
      result = 'copied'
    } catch {
      result = copyWithSelection(text) ? 'copied' : 'error'
    }
    if (!mounted || current !== attempt) return
    clearTimeout(timer)
    status = result
    message = ''
    await tick()
    if (!mounted || current !== attempt) return
    message = result === 'copied' ? 'Copied to clipboard' : 'Unable to copy to clipboard'
    const holdUntil = Date.now() + COPY_MAX_HOLD_MS
    function resetFeedback() {
      // Keep success visible while hovered, with a deadline in case leave never fires.
      if (result === 'copied' && options.keepWhile?.() && Date.now() < holdUntil) {
        timer = setTimeout(resetFeedback, COPY_HOLD_CHECK_MS)
        return
      }
      status = 'idle'
      message = ''
    }
    timer = setTimeout(resetFeedback, options.resetAfter ?? DEFAULT_COPY_RESET_MS)
  }

  return {
    get status() {
      return status
    },
    get message() {
      return message
    },
    copy,
  }
}

function copyWithSelection(text: string): boolean {
  const previousFocus = document.activeElement
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  try {
    field.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true })
  }
}
