<script lang="ts" module>
  import type { Snippet } from 'svelte'
  import type { ChoiceOption } from '$lib/components/ui/types'

  export type SelectionPanelItem = ChoiceOption & {
    content: Snippet
  }
</script>

<script lang="ts">
  import { tick } from 'svelte'
  import ListSelect from '$lib/components/ui/ListSelect.svelte'
  import Select from '$lib/components/ui/Select.svelte'
  import { cn } from '$lib/utils'

  let {
    id,
    label,
    items,
    activeValue = $bindable(),
    defaultValue,
    placeholder = 'Select...',
    stickyOffset = 'var(--nav-height, 0px)',
    panelMaxHeight,
    class: className,
  }: {
    id: string
    label: string
    items: SelectionPanelItem[]
    activeValue?: string
    defaultValue?: string
    placeholder?: string
    stickyOffset?: string
    panelMaxHeight?: string
    class?: string
  } = $props()

  let selected = $derived(
    items.find((item) => item.value === activeValue) ?? items.find((item) => item.value === defaultValue) ?? items[0]
  )
  // The mobile menu resets to the default through its placeholder
  let mobileItems = $derived(items.filter((item) => item.value !== defaultValue))
  let panel: HTMLDivElement | undefined = $state()
  let mobileMenu: HTMLDivElement | undefined = $state()
  let mobileStuck = $state(false)

  $effect(() => {
    const menu = mobileMenu
    if (!menu) return

    function updateStickyMask() {
      if (!menu) return
      const top = parseFloat(getComputedStyle(menu).top)
      const rect = menu.getBoundingClientRect()
      mobileStuck = menu.offsetHeight > 0 && rect.top <= top + 1 && rect.bottom > 0
    }

    updateStickyMask()
    window.addEventListener('scroll', updateStickyMask, { passive: true })
    window.addEventListener('resize', updateStickyMask)
    return () => {
      window.removeEventListener('scroll', updateStickyMask)
      window.removeEventListener('resize', updateStickyMask)
    }
  })

  async function select(value: string, reveal: boolean) {
    if (value === selected?.value) return
    activeValue = value
    if (!reveal) return
    await tick()
    if (!panel) return

    const menuHeight = mobileMenu?.offsetHeight ?? 0
    panel.style.scrollMarginTop = `calc(${stickyOffset} + ${menuHeight}px + 0.5rem)`
    panel.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
</script>

{#if selected}
  <div
    class={cn('selection-panel md:grid md:grid-cols-4 md:gap-x-4 lg:grid-cols-12', className)}
    style:--section-sticky-top={stickyOffset}
  >
    <div bind:this={mobileMenu} class="section-mobile sticky z-20 bg-background md:hidden" class:stuck={mobileStuck}>
      <Select
        {label}
        {placeholder}
        value={selected.value === defaultValue ? undefined : selected.value}
        showPlaceholder={!!defaultValue}
        options={mobileItems}
        class="w-full"
        onchange={(value) => {
          const next = value ?? defaultValue
          if (next) void select(next, true)
        }}
      />
    </div>

    <div class="section-sidebar sticky hidden self-start md:col-span-1 md:block lg:col-span-3">
      <ListSelect
        {id}
        {label}
        options={items}
        activeValue={selected.value}
        panelId={`${id}-panel`}
        onselect={(value, source) => void select(value, source === 'click')}
      />
    </div>

    <div class="min-w-0 md:col-span-3 lg:col-span-9">
      {#key selected.value}
        <!-- The bounded region needs keyboard focus so its content can be scrolled. -->
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div
          bind:this={panel}
          id={`${id}-panel`}
          role="region"
          aria-label={selected.label}
          tabindex={panelMaxHeight ? 0 : undefined}
          class:scroll-panel={!!panelMaxHeight}
          style:max-height={panelMaxHeight}
        >
          {@render selected.content()}
        </div>
      {/key}
    </div>
  </div>
{/if}

<style>
  .section-mobile,
  .section-sidebar {
    top: var(--section-sticky-top);
  }

  .section-mobile::before {
    content: '';
    position: absolute;
    bottom: 100%;
    left: 50%;
    width: 100vw;
    height: var(--section-sticky-top);
    transform: translateX(-50%);
    background: var(--color-background);
    pointer-events: none;
    opacity: 0;
    transition: opacity 250ms ease;
  }

  .section-mobile.stuck::before {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .section-mobile::before {
      transition: none;
    }
  }

  .scroll-panel {
    overflow-y: auto;
  }
</style>
