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
    let next: number
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (index + 1) % options.length
        break
      case 'ArrowUp':
      case 'ArrowLeft':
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
    document.getElementById(`${id}-tab-${options[next].value}`)?.focus()
  }
</script>

<div role="tablist" aria-label={label} aria-orientation="vertical" class={cn('flex flex-col', className)}>
  {#each groups as group}
    {#if group.label}
      <small class="mb-1">{group.label}</small>
    {/if}
    <div aria-hidden="true" class="border-t border-border"></div>
    {#each group.items as item, position (item.value)}
      {#if position > 0}
        <div aria-hidden="true" class="border-t border-border"></div>
      {/if}
      <Button
        variant={activeValue === item.value ? 'default' : 'ghost'}
        size="sm"
        role="tab"
        id={`${id}-tab-${item.value}`}
        aria-selected={activeValue === item.value}
        aria-controls={panelId}
        tabindex={focusValue === item.value ? 0 : -1}
        class="h-auto min-h-6 justify-start rounded-none border-0 whitespace-normal px-2 py-1 text-left shadow-none"
        onclick={() => onselect(item.value, 'click')}
        onkeydown={(event) =>
          handleKeys(
            event,
            options.findIndex((tab) => tab.value === item.value)
          )}>{item.label}</Button
      >
    {/each}
    <div aria-hidden="true" class="mb-6 border-t border-border"></div>
  {/each}
</div>
