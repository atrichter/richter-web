<script lang="ts">
  import ArrowRight from '@jis3r/icons/icons/arrow-right'
  import ArrowUpRight from '@jis3r/icons/icons/arrow-up-right'
  import ColorSwatch from '$lib/components/ColorSwatch.svelte'
  import { reveal } from '$lib/actions/reveal'
  import CopyButton from '$lib/components/ui/CopyButton.svelte'
  import Link from '$lib/components/ui/Link.svelte'
  import Button from '$lib/components/ui/Button.svelte'
  import Card from '$lib/components/ui/Card.svelte'
  import { themeColors, themeFonts } from '$lib/theme'
</script>

<svelte:head>
  <title>Theme | Andrew Richter</title>
</svelte:head>

<main class="theme-page">
  <header use:reveal class:reveal class="container">
    <h1>Theme</h1>
    <p>Showcase of text, colors, and components.</p>
  </header>

  <section use:reveal class:reveal class="typography container layout-grid">
    <h2 class="col-span-4 lg:col-span-12">Typography</h2>

    {#each Object.entries(themeFonts) as [, font]}
      <div class="col-span-4 lg:col-span-6">
        <h3 style:font-family="{font.name}, {font.fallback}">{font.name}</h3>
        <p>
          {#each Object.entries(font.weights) as [weightName, weightValue]}
            <span
              class="capitalize inline-block whitespace-nowrap mr-4 text-3xl"
              style:font-family="{font.name}, {font.fallback}"
              style:font-weight={weightValue}
            >
              {weightName}
              <sup class="relative -top-6 -ml-2 text-xs">{weightValue}</sup>
            </span>
            <br class="sm:hidden" />
            <span
              class="italic capitalize inline-block whitespace-nowrap mr-4 text-3xl"
              style:font-family="{font.name}, {font.fallback}"
              style:font-weight={weightValue}
            >
              {weightName} italic
              <sup class="relative -top-6 -ml-2 text-xs">{weightValue}</sup>
            </span>
            <br class="sm:hidden" />
          {/each}
        </p>
      </div>
    {/each}

    <div class="col-span-4 lg:col-span-6">
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <p>The quick brown fox jumps over the <a href="/">lazy dog</a>.</p>

      <ul>
        <li>First item</li>
        <li>
          Second item
          <ol>
            <li>First subitem</li>
            <li>Second subitem</li>
            <li>Third subitem</li>
          </ol>
        </li>
        <li>Third item</li>
      </ul>

      <p><small>Small caption text</small></p>
    </div>
  </section>

  <section use:reveal class:reveal class="colors container layout-grid">
    <div class="col-span-4 lg:col-span-12 mb-8">
      <h2>Color Palette</h2>
      <p>Pairs of inverse colors.</p>
    </div>
    <div class="col-span-2 lg:col-span-4 grid grid-cols-2 gap-4">
      {#each Object.entries(themeColors) as [name, hex]}
        <ColorSwatch {name} {hex} />
      {/each}
    </div>
  </section>

  <section use:reveal class:reveal class="buttons container layout-grid">
    <div class="col-span-4 lg:col-span-12">
      <h2>Buttons</h2>
    </div>

    <div class="col-span-4 lg:col-span-12 flex flex-wrap items-center gap-3">
      <Button>Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>

    <div class="col-span-4 lg:col-span-12 flex flex-wrap items-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>

    <div class="col-span-4 lg:col-span-12 flex flex-wrap items-center gap-3">
      <Button size="icon-xs" aria-label="Extra small plus icon">+</Button>
      <Button size="icon-sm" aria-label="Small plus icon">+</Button>
      <Button size="icon" aria-label="Plus icon">+</Button>
      <Button size="icon-lg" aria-label="Large plus icon">+</Button>
      <Button variant="secondary">
        <span aria-hidden="true">+</span>
        With icon
      </Button>
      <Button variant="outline" size="lg">
        <span aria-hidden="true">+</span>
        Large icon button
      </Button>
    </div>

    <div class="col-span-4 lg:col-span-12 flex flex-wrap items-center gap-3">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>Disabled</Button>
    </div>
  </section>

  <section use:reveal class:reveal class="links container layout-grid">
    <div class="col-span-4 lg:col-span-12">
      <h2 id="links">Links</h2>
    </div>

    <div class="col-span-4 lg:col-span-12 flex flex-wrap items-center gap-6">
      <Link href="#links" underline>Underlined</Link>
      <Link href="#links" icon={ArrowRight}>Left</Link>
      <Link href="#links" icon={ArrowUpRight} iconPosition="right">Right</Link>
      <Link href="#links" icon={ArrowRight} iconAnimation="hold" iconVisibility="always">Hold</Link>
      <Link href="#links" icon={ArrowRight} iconAnimation="pulse" iconVisibility="always">Pulse</Link>
      <Link href="#links" icon={ArrowRight} iconAnimation="loop" iconVisibility="always">Loop</Link>
      <CopyButton value="contact@andrewtrichter.com">Copy</CopyButton>
    </div>
  </section>

  <section class="cards container layout-grid">
    <div class="col-span-4 lg:col-span-12">
      <h2>Cards</h2>
      <p>Reusable UI card with optional media, text, and link.</p>
    </div>

    <div class="col-span-4 lg:col-span-4">
      <Card>
        <h3 class="mt-0">Card example</h3>
        <h4>This is a card</h4>
        <p>Put any markup in the body. The shell only handles the frame, media slot, and padding.</p>
        <a href="/">Go home</a>
      </Card>
    </div>
    <div class="col-span-4 lg:col-span-4">
      <Card>
        {#snippet media()}
          <img src="/web-app-manifest-512x512.png" alt="" />
        {/snippet}
        <h3 class="mt-0">With media</h3>
        <p>Pass a media snippet for content above the padded body.</p>
      </Card>
    </div>
  </section>
</main>
