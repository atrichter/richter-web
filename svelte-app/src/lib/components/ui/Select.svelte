<script lang="ts" module>
  export type SelectOption = {
    value: string
    label: string
    group?: string
  }
</script>

<script lang="ts">
  import { Select } from 'bits-ui'
  import { tick } from 'svelte'
  import Check from '@jis3r/icons/icons/check'
  import ChevronDown from '@jis3r/icons/icons/chevron-down'
  import { buttonVariants } from './Button.svelte'
  import { useIconAnimation } from './useIconAnimation.svelte.js'
  import { cn } from '$lib/utils'

  let {
    options,
    value = $bindable(),
    label,
    disabled = false,
    onchange,
    placeholder = 'Select...',
    showPlaceholder = true,
    class: className,
  }: {
    options: SelectOption[]
    value?: string
    label: string
    disabled?: boolean
    onchange?: (value: string | undefined) => void
    placeholder?: string
    showPlaceholder?: boolean
    class?: string
  } = $props()

  const emptyValue = '__select_placeholder__'
  let rootItems = $derived(
    showPlaceholder ? [{ value: emptyValue, label: placeholder, disabled: true }, ...options] : options
  )

  function changeValue(next: string) {
    value = next === emptyValue ? undefined : next
    onchange?.(value)
  }

  const animation = useIconAnimation(
    () => 0,
    () => 'loop'
  )
  const animationEvents = $derived(animation.events<HTMLButtonElement>({}, { keys: ['Enter', ' '] }))

  let trigger: HTMLButtonElement | null = $state(null)
  let content: HTMLDivElement | null = $state(null)
  let viewport: HTMLDivElement | null = $state(null)
  let open = $state(false)
  let sideOffset = $state(4)
  let openingPointer: { id: number; x: number; y: number } | null = null

  $effect(() => {
    if (!open) {
      sideOffset = 4
    } else if (trigger && content) {
      void alignSelected()
    }
  })

  async function alignSelected() {
    await tick()
    if (!open || !trigger || !content || !viewport) return
    const selected = content.querySelector<HTMLElement>('[data-selected]')
    if (!selected) return

    const triggerRect = trigger.getBoundingClientRect()
    const contentRect = content.getBoundingClientRect()
    const selectedRect = selected.getBoundingClientRect()
    const selectedOffset = selectedRect.top - contentRect.top + viewport.scrollTop
    const center = triggerRect.top + triggerRect.height / 2
    const idealTop = center - selectedOffset - selectedRect.height / 2
    const top = Math.max(8, Math.min(idealTop, window.innerHeight - contentRect.height - 8))
    sideOffset = top - triggerRect.bottom
    await tick()
    if (!viewport) return
    viewport.scrollTop = Math.max(0, selectedOffset + selectedRect.height / 2 - (center - top))
  }

  let groups = $derived.by(() => {
    const result: { label?: string; options: SelectOption[] }[] = []
    for (const option of options) {
      const last = result[result.length - 1]
      if (!last || last.label !== option.group) {
        result.push({ label: option.group, options: [option] })
      } else {
        last.options.push(option)
      }
    }
    return result
  })
</script>

<svelte:window
  onpointerupcapture={(event) => {
    if (!openingPointer || event.pointerId !== openingPointer.id) return
    const distance = Math.hypot(event.clientX - openingPointer.x, event.clientY - openingPointer.y)
    openingPointer = null
    // Ignore the opening click when the aligned option lands under the pointer.
    if (distance < 5 && event.target instanceof Node && content?.contains(event.target)) event.preventDefault()
  }}
  onpointercancel={(event) => {
    if (event.pointerId === openingPointer?.id) openingPointer = null
  }}
/>

{#snippet item(option: SelectOption)}
  <Select.Item
    value={option.value}
    label={option.label}
    class="flex cursor-pointer items-center justify-between gap-2 rounded-none px-2.5 py-1.5 text-sm outline-none data-highlighted:bg-ink/10 data-selected:bg-ink data-selected:text-paper data-selected:data-highlighted:bg-ink/85"
  >
    {option.label}
    <span aria-hidden="true" class="pointer-events-none inline-flex size-4 shrink-0 items-center justify-center">
      {#if value === option.value}
        <Check size={12} />
      {/if}
    </span>
  </Select.Item>
{/snippet}

<Select.Root
  type="single"
  {disabled}
  items={rootItems}
  value={value ?? (showPlaceholder ? emptyValue : '')}
  bind:open
  onValueChange={changeValue}
>
  <Select.Trigger
    bind:ref={trigger}
    {...animationEvents}
    data-select-trigger=""
    onpointerdowncapture={(event) => {
      if (!open) openingPointer = { id: event.pointerId, x: event.clientX, y: event.clientY }
    }}
    aria-label={label}
    class={cn(
      buttonVariants({ variant: 'default' }),
      'w-full items-center justify-between gap-2 rounded-none border-0 bg-ink shadow-none text-paper hover:bg-ink data-[state=open]:bg-paper data-[state=open]:text-ink',
      className
    )}
  >
    <Select.Value {placeholder} />
    <span aria-hidden="true" class="pointer-events-none inline-flex size-4 shrink-0 items-center justify-center">
      <ChevronDown size={16} animate={animation.animate} />
    </span>
  </Select.Trigger>
  <Select.Portal>
    <Select.Content
      bind:ref={content}
      side="bottom"
      align="start"
      strategy="fixed"
      avoidCollisions={false}
      {sideOffset}
      class="z-150 max-h-[min(20rem,calc(100dvh-1rem))] min-w-(--bits-select-anchor-width) flex overflow-hidden rounded-none border border-border bg-paper py-0 text-ink shadow-md"
    >
      <Select.Viewport bind:ref={viewport} class="min-h-0">
        {#if showPlaceholder}
          <Select.Item
            value={emptyValue}
            label={placeholder}
            class="flex cursor-pointer items-center px-2.5 py-1.5 text-sm text-gray outline-none data-highlighted:bg-ink/10"
          >
            {placeholder}
          </Select.Item>
        {/if}
        {#each groups as group}
          {#if group.label}
            <Select.Group>
              <Select.GroupHeading><small class="px-3 py-1">{group.label}</small></Select.GroupHeading>
              {#each group.options as option (option.value)}
                {@render item(option)}
              {/each}
            </Select.Group>
          {:else}
            {#each group.options as option (option.value)}
              {@render item(option)}
            {/each}
          {/if}
        {/each}
      </Select.Viewport>
    </Select.Content>
  </Select.Portal>
</Select.Root>
