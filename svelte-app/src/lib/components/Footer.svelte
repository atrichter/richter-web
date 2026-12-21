<script lang="ts">
  import CopyButton from '$lib/components/ui/CopyButton.svelte'
  import Link from '$lib/components/ui/Link.svelte'
  import ArrowRight from '@jis3r/icons/icons/arrow-right'
  import { reveal } from '$lib/actions/reveal'
</script>

<footer use:reveal class:reveal class="container layout-grid mt-16 pt-16 pb-24 gap-y-16">
  <div class="order-last col-span-4 lg:order-first lg:col-span-4">
    <h2 class="footer-heading">Andrew Richter</h2>
    <p class="text-gray">Portland, OR</p>
  </div>

  <div class="col-span-4 lg:col-span-2 lg:col-start-9">
    <h2 class="footer-heading">Explore</h2>
    <ul>
      <li>
        <Link class="text-gray hover:text-slate" external href="/resume.pdf">Resume</Link>
      </li>
      <li>
        <Link class="text-gray hover:text-slate" icon={ArrowRight} href="/theme">Theme</Link>
      </li>
    </ul>
  </div>

  <div class="col-span-4 lg:col-span-2 lg:col-start-11">
    <h2 class="footer-heading">Connect</h2>
    <ul>
      <li>
        <CopyButton class="text-gray hover:text-slate" value="andrewrichter22@gmail.com">Email</CopyButton>
      </li>
      <li>
        <Link class="text-gray hover:text-slate" external href="https://github.com/atrichter/richter-website">
          Github
        </Link>
      </li>
      <li>
        <Link class="text-gray hover:text-slate" external href="https://www.linkedin.com/in/andrewtrichter/">
          LinkedIn
        </Link>
      </li>
    </ul>
  </div>
</footer>

<style>
  .footer-heading {
    color: var(--color-slate);
    font-family: var(--font-lato);
    font-weight: var(--font-weight-lato-bold);
    font-size: var(--text-sm);
    font-style: normal;
    margin: var(--spacing-2) 0;
  }

  .footer-heading::after {
    content: none;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    margin: var(--spacing-1) 0;
  }

  li:first-child {
    margin-top: var(--spacing-4);
  }

  li::before {
    content: none;
  }
</style>
