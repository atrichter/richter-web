<script lang="ts">
  import Button from './Button.svelte'
  import { cn } from '$lib/utils'
  import type { ChoiceOption } from '$lib/components/ui/types'

  let {
    id,
    label,
    options,
    activeValue,
    panelId,
    onselect,
    class: className,
  }: {
    id: string
    label: string
    options: ChoiceOption[]
    activeValue?: string
    panelId: string
    onselect: (value: string, source: 'click' | 'keyboard') => void
    class?: string
  } = $props()

  let groups = $derived.by(() => {
    const result: { label?: string; items: ChoiceOption[] }[] = []
    for (const item of options) {
      const last = result[result.length - 1]
      if (!last || last.label !== item.group) {
        result.push({ label: item.group, items: [item] })
      } else {
        last.items.push(item)
      }
    }
    return result
  })
  let focusValue = $derived(options.some((item) => item.value === activeValue) ? activeValue : options[0]?.value)

  function handleKeys(event: KeyboardEvent, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return

    let next: number
    switch (event.key) {
      case 'ArrowDown':
        next = (index + 1) % options.length
        break
      case 'ArrowUp':
        next = (index - 1 + options.length) % options.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = options.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    onselect(options[next].value, 'keyboard')
    document.getElementById(`${id}-option-${options[next].value}`)?.focus()
  }
</script>

<div role="listbox" aria-label={label} aria-controls={panelId} class={cn('flex flex-col gap-6', className)}>
  {#each groups as group, groupIndex}
    <div
      role={group.label ? 'group' : 'presentation'}
      aria-labelledby={group.label ? `${id}-group-${groupIndex}` : undefined}
    >
      {#if group.label}
        <small id={`${id}-group-${groupIndex}`} class="mb-1 block">{group.label}</small>
      {/if}
      {#each group.items as item (item.value)}
        <Button
          variant={activeValue === item.value ? 'default' : 'ghost'}
          size="sm"
          role="option"
          id={`${id}-option-${item.value}`}
          aria-selected={activeValue === item.value}
          tabindex={focusValue === item.value ? 0 : -1}
          class="h-auto min-h-6 w-full justify-start rounded-none border-x-0 border-t border-b-0 border-border px-2 py-1 text-left whitespace-normal shadow-none last:border-b pointer-coarse:min-h-11"
          onclick={() => onselect(item.value, 'click')}
          onkeydown={(event) => handleKeys(event, options.indexOf(item))}
        >
          {item.label}
        </Button>
      {/each}
    </div>
  {/each}
</div>
