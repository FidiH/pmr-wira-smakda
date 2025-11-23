<script>
  import { onMount, onDestroy } from "svelte";

  let openMenu = false;
  let scrolled = false;
  let menu;
  let btnOpenMenu;
  let btnClose;

  function toggleMenu(event) {
    event.stopPropagation();
    openMenu = !openMenu;
  }

  function handleClickOutside(event) {
    if (
      openMenu &&
      menu &&
      !menu.contains(event.target) &&
      !btnOpenMenu.contains(event.target)
    ) {
      openMenu = false;
    }
  }
  
  function handleScroll() {
    // Scroll handling logic bisa ditambahkan di sini
  }

  onMount(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("click", handleClickOutside);
      window.addEventListener("scroll", handleScroll);
    }
  });

  onDestroy(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("click", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    }
  });
</script>

<header class="fixed top-0 left-0 w-full z-10">
  <div class="flex justify-between items-center m-7 px-5 py-3 bg-white/80 shadow-xl rounded-2xl">
    <!-- Brand / Logo -->
    <a href="/">
      <h2 class="font-semibold">TheBranch</h2>
      <!-- <img src="/logo.png" width="50" class="scale-150 translate-x-2" alt="logo"> -->
    </a>

    <!-- Desktop Navigation -->
    <nav class="hidden md:flex items-center space-x-8 font-semibold">
      <a href="/" class="hover:text-sky-600 transition">HOME</a>
      <a href="/" class="hover:text-sky-600 transition">PRODUK</a>
      <a href="/" class="hover:text-sky-600 transition">ABOUT</a>
      <a href="/" class="hover:text-sky-600 transition">CONTACT</a>
    </nav>

    <!-- Mobile Menu Button -->
    <button
      bind:this={btnOpenMenu}
      on:click={toggleMenu}
      class="md:hidden"
      type="button"
      title="Tombol Menu"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="25"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path
          fill-rule="evenodd"
          d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
        />
      </svg>
    </button>
  </div>

  <!-- Mobile Navigation Menu -->
  <nav
    bind:this={menu}
    class="md:hidden flex flex-col bg-white/80 rounded-lg w-36 px-4 py-4 font-semibold leading-7 absolute top-9 right-9 rounded-tr-3xl shadow-lg text-slate-800 border border-gray-200 transform transition-all duration-300 ease-in-out origin-top-right {openMenu ? 'scale-100 opacity-100 visible' : 'scale-95 opacity-0 invisible pointer-events-none'}"
  >
    <a href="/" class="hover:text-sky-600 transition">HOME</a>
    <a href="/" class="hover:text-sky-600 transition">PRODUK</a>
    <a href="/" class="hover:text-sky-600 transition">ABOUT</a>
    <a href="/" class="hover:text-sky-600 transition">CONTACT</a>

    <!-- Close Button -->
    <button
      bind:this={btnClose}
      on:click={toggleMenu}
      class="absolute bg-white rounded-full shadow p-1 top-2 right-2 hover:bg-gray-100 transition"
      type="button"
      title="Tutup Menu"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path
          d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"
        />
      </svg>
    </button>
  </nav>
</header>