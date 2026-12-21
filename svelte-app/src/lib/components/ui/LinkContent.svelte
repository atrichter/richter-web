<script lang="ts">
  import type { Snippet } from 'svelte'
  import { fade } from 'svelte/transition'
  import { cn } from '$lib/utils'
  import { LINK_REVEAL_DURATION_MS, type LinkVisualProps } from './linkStyles'

  let {
    icon: Icon,
    iconPosition = 'left',
    iconSize,
    iconVisibility = 'hover',
    animate = false,
    swapDuration = 0,
    reduceMotion = false,
    children,
  }: LinkVisualProps & {
    animate?: boolean
    swapDuration?: number
    reduceMotion?: boolean
    children?: Snippet
  } = $props()
</script>

{#if Icon}
  <span
    class={cn(
      'pointer-events-none grid transition-[grid-template-columns,opacity] duration-(--link-reveal-duration) ease-[ease] motion-reduce:transition-none',
      iconVisibility === 'always'
        ? 'grid-cols-[minmax(0,1fr)] opacity-100'
        : 'grid-cols-[minmax(0,0fr)] opacity-0 group-hover/link:grid-cols-[minmax(0,1fr)] group-hover/link:opacity-100 group-focus-visible/link:grid-cols-[minmax(0,1fr)] group-focus-visible/link:opacity-100 [@media(hover:none)]:grid-cols-[minmax(0,1fr)] [@media(hover:none)]:opacity-100'
    )}
    style:--link-reveal-duration={`${LINK_REVEAL_DURATION_MS}ms`}
    aria-hidden="true"
    class:order-last={iconPosition === 'right'}
  >
    <span class="flex min-w-0">
      <span
        class={cn(
          'flex shrink-0 [&_svg]:block [&_svg]:size-(--link-icon-size)!',
          iconPosition === 'left' ? 'pr-1' : 'pl-1',
          iconVisibility === 'hover' &&
            'transition-transform duration-(--link-reveal-duration) ease-[ease] group-hover/link:translate-x-0 group-focus-visible/link:translate-x-0 [@media(hover:none)]:translate-x-0 motion-reduce:transition-none motion-reduce:translate-none',
          iconVisibility === 'hover' && (iconPosition === 'left' ? '-translate-x-full' : 'translate-x-full')
        )}
        style:--link-icon-size={iconSize === undefined ? '1em' : `${iconSize}px`}
      >
        {#if swapDuration > 0}
          <span class="grid">
            {#key Icon}
              <span
                class="col-start-1 row-start-1 flex items-center [&_svg]:block"
                transition:fade={{ duration: reduceMotion ? 0 : swapDuration }}
              >
                <Icon size={iconSize} {animate} />
              </span>
            {/key}
          </span>
        {:else}
          <Icon size={iconSize} {animate} />
        {/if}
      </span>
    </span>
  </span>
{/if}
<span>{@render children?.()}</span>
