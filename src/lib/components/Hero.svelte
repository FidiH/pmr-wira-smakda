<script>
  import Indicator from "./Indicator.svelte";
</script>

<section class="w-full bg-[url(/bg.jpg)] bg-cover bg-center text-white drop-shadow-sm relative overflow-hidden py-32">
  <!-- Layer overlay -->
  <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center_right,_var(--tw-gradient-stops))] from-transparent to-slate-600/80"></div>
  
  <!-- Konten -->
  <div class="relative px-7 py-20 md:py-44 lg:py-52 max-w-7xl mx-auto">
    <div class="max-w-2xl">
      <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight md:leading-tight lg:leading-tight mb-4">
        Langkah kecil untuk 
        <span class="bg-gradient-to-br from-red-200 to-orange-200 text-transparent bg-clip-text drop-shadow-sm">
          membangun
        </span> 
        pondasi besar
      </h1>
      
      <p class="text-lg sm:text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed max-w-xl">
        Kenal lebih dekat dengan ekskul kami
      </p>
      
      <a 
        href="/#tentang" 
        class="inline-flex items-center gap-2 py-3 px-6 md:py-4 md:px-8 font-semibold rounded-lg bg-white text-black shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 relative group"
      >
        <span>Jelajahi</span>
        <span class="absolute -top-1 -right-1 group-hover:scale-110 transition-transform duration-300">
          <Indicator />
        </span>
      </a>
    </div>
  </div>
</section>