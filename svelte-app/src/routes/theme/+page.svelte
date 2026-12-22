<script lang="ts">
  import ArrowRight from '@jis3r/icons/icons/arrow-right'
  import ArrowUpRight from '@jis3r/icons/icons/arrow-up-right'

  import { reveal } from '$lib/actions/reveal'
  import { themeColors, themeFonts } from '$lib/theme'
  import Card from '$lib/components/ui/Card.svelte'
  import Button from '$lib/components/ui/Button.svelte'
  import Link from '$lib/components/ui/Link.svelte'
  import CopyButton from '$lib/components/ui/CopyButton.svelte'
  import Select from '$lib/components/ui/Select.svelte'
  import VerticalTabs from '$lib/components/ui/VerticalTabs.svelte'

  let activeSelect = $state<string | undefined>()
  let activeVerticalTab = $state<string | undefined>()

  const groupedColors = [
    { value: 'ink', label: 'Ink', group: 'Neutrals' },
    { value: 'paper', label: 'Paper', group: 'Neutrals' },
    { value: 'blue', label: 'Blue', group: 'Colors' },
    { value: 'yellow', label: 'Yellow', group: 'Colors' },
    { value: 'teal', label: 'Teal', group: 'Colors' },
    { value: 'rose', label: 'Rose', group: 'Colors' },
  ]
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
      <Card
        class="col-span-4 lg:col-span-6"
        variant="outline"
        padding={8}
        href={font.googleFontsUrl}
        linkLabel="View {font.name} on Google Fonts"
        target="_blank"
        icon={ArrowUpRight}
        iconColor="gray"
        iconPosition="top-right"
      >
        <h3 class="mt-0" style:font-family="{font.name}, {font.fallback}">{font.name}</h3>
        <p class="mb-0">
          {#each Object.entries(font.weights) as [weightName, weightValue]}
            <span
              class="capitalize inline-block whitespace-nowrap mr-4 text-2xl"
              style:font-family="{font.name}, {font.fallback}"
              style:font-weight={weightValue}
            >
              {weightName}
              <sup class="relative -top-6 -ml-2 text-xs">{weightValue}</sup>
            </span>
            <br class="sm:hidden" />
            <span
              class="italic capitalize inline-block whitespace-nowrap mr-4 text-2xl"
              style:font-family="{font.name}, {font.fallback}"
              style:font-weight={weightValue}
            >
              {weightName} italic
              <sup class="relative -top-6 -ml-2 text-xs">{weightValue}</sup>
            </span>
            <br class="sm:hidden" />
          {/each}
        </p>
      </Card>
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

  <section class="components container layout-grid">
    <h2 class="col-span-4 lg:col-span-12">Components</h2>

    <div class="col-span-4 lg:col-span-12">
      <h3 id="links">Links</h3>
    </div>
    <div class="col-span-4 lg:col-span-12 flex flex-wrap items-center gap-6">
      <Link href="#links" underline="hover">Underlined</Link>
      <Link href="#links" icon={ArrowRight}>Left</Link>
      <Link href="#links" icon={ArrowUpRight} iconPosition="right">Right</Link>
      <Link href="#links" icon={ArrowRight} iconAnimation="hold" iconVisibility="always">Hold</Link>
      <Link href="#links" icon={ArrowRight} iconAnimation="pulse" iconVisibility="always">Pulse</Link>
      <Link href="#links" icon={ArrowRight} iconAnimation="loop" iconVisibility="always">Loop</Link>
      <CopyButton value="copied text">Copy</CopyButton>
    </div>
    <div class="col-span-4 lg:col-span-12">
      <h3>Buttons</h3>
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
      <Button size="icon-xs" radius="md" aria-label="Extra small plus icon">+</Button>
      <Button size="icon-sm" radius="md" aria-label="Small plus icon">+</Button>
      <Button size="icon" radius="md" aria-label="Plus icon">+</Button>
      <Button size="icon-lg" radius="md" aria-label="Large plus icon">+</Button>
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
    <div class="col-span-4 lg:col-span-12">
      <h3>Select</h3>
    </div>
    <div class="col-span-2">
      <Select label="Color" options={groupedColors} bind:value={activeSelect} />
    </div>
    <div class="col-span-2">
      <VerticalTabs
        id="theme-vertical-tabs"
        label="Project tabs"
        options={groupedColors}
        activeValue={activeVerticalTab}
        panelId="theme-vertical-panel"
        onselect={(id) => (activeVerticalTab = id)}
      />
    </div>
  </section>

  <section use:reveal class:reveal class="colors container layout-grid">
    <div class="col-span-4 lg:col-span-12 mb-8">
      <h2>Color Palette</h2>
      <p>Pairs of inverse colors.</p>
    </div>
    <div class="col-span-4 sm:col-span-2 lg:col-span-4 grid grid-cols-2 gap-4">
      {#each Object.entries(themeColors) as [name, hex]}
        <Card padding={3} gap={0} class="bg-white shadow-sm">
          {#snippet media()}
            <div class="aspect-square w-full" style:background={hex}></div>
          {/snippet}
          <p class="m-0 font-lato font-bold capitalize">{name}</p>
          <CopyButton value={hex} aria-label="Copy {name} hex code {hex}" class="text-xs text-gray">{hex}</CopyButton>
        </Card>
      {/each}
    </div>
  </section>
</main>
