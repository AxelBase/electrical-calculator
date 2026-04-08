<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  
  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;
  let currentTheme = 'light';

  function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.dataset.bsTheme = currentTheme;
  }

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass-card rounded-pill px-4 py-2 d-flex justify-content-between align-items-center">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 32px; transition: 0.3s" class="brand-logo" />
        <span class="fw-bold fs-5 d-none d-sm-inline" style="color: var(--color-text-main)">AxelBase</span>
      </a>

      <button class="btn-theme shadow-sm" on:click={toggleTheme} aria-label="Toggle Theme">
        {#if currentTheme === 'light'}
          <i class="bi bi-moon-stars-fill"></i>
        {:else}
          <i class="bi bi-sun-fill"></i>
        {/if}
      </button>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button class="btn-coffee shadow-sm" on:click={toggleDropdown}>
          <i class="bi bi-cup-hot-fill"></i>
          <span class="d-none d-md-inline">Buy me a coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown glass-card mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a 
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount border-0"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav d-none d-lg-flex align-items-center gap-3 m-0">
      <li><a class="nav-lnk" href="{base}/">Home</a></li>
      <li><a class="nav-lnk" href="{base}/#about">About</a></li>
      <li><a class="nav-lnk" href="{base}/#how-to-use">How to Use</a></li>
      <li><a class="nav-lnk" href="{base}/#faq">FAQ</a></li>
      <li><a class="btn btn-accent rounded-pill px-4 fw-bold ms-2" href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<main>
  <slot />
</main>

<footer class="glass-card m-3 py-3 text-center border-0">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small opacity-75">
    <span>© {currentYear} AxelBase Electrical Calculator</span>
    <div class="d-flex gap-4">
      <a href="{base}/privacy" class="text-decoration-none color-inherit">Privacy</a>
      <a href="{base}/terms" class="text-decoration-none color-inherit">Terms</a>
    </div>
  </div>
</footer>

<style>
  .brand-logo:hover { transform: rotate(15deg) scale(1.1); }
  
  .nav-lnk {
    text-decoration: none;
    color: var(--color-text-muted);
    font-weight: 600;
    font-size: 0.9rem;
    transition: 0.3s;
    padding: 5px 10px;
  }
  .nav-lnk:hover { color: var(--color-accent); }

  .btn-theme {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid var(--glass-border);
    background: var(--glass-bg);
    color: var(--color-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
  }
  .btn-theme:hover { transform: rotate(20deg) scale(1.1); }

  .btn-coffee {
    background: #ffdd00;
    color: #333;
    border: none;
    padding: 8px 20px;
    border-radius: 50px;
    font-weight: 700;
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: 0.3s;
  }
  .btn-coffee:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(255,221,0,0.3); }

  .btn-accent {
    background: var(--color-accent);
    color: white !important;
    border: none;
    transition: 0.3s;
  }
  .btn-accent:hover { transform: translateY(-2px); opacity: 0.9; }

  /* ADAPTED DROPDOWN STYLES */
  .bmac-dropdown {
    position: absolute;
    top: 120%;
    left: 0;
    width: 240px;
    overflow: hidden;
    z-index: 1000;
    padding: 8px 0;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.9rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(var(--color-accent-rgb, 65, 34, 39), 0.08);
    color: var(--color-accent);
    padding-left: 25px;
  }

  .bmac-dropdown .amount {
    font-weight: 800;
    color: var(--color-accent);
    font-size: 1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
    margin-top: 5px;
    font-size: 0.85rem;
    opacity: 0.8;
  }

  .color-inherit { color: inherit; }
</style>