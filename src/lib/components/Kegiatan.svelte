<script>
  let articleStyle = "relative rounded-xl bg-gradient-to-br from-red-200 to-orange-200 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group";
  let layerStyle = "absolute inset-0 bg-gradient-to-b from-red-200/40 to-slate-700/60 transition-all duration-500 group-hover:from-red-200/30 group-hover:to-slate-700/70";
</script>

<section class="px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
  <div class="max-w-7xl mx-auto">
    <!-- Grid Container -->
    <div class="flex flex-wrap justify-center gap-3">

      {#each {length: 8}, index }
      <!-- Article 1 -->
      <article class="{articleStyle} aspect-[10/4] md:aspect-[7/5]">
        <div
          class="absolute inset-0 bg-[url(/img/2.jpg)] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          ></div>
        <div class="{layerStyle}"></div>
        <!-- Content -->
        <div class="relative h-full flex flex-col justify-end p-6 text-white">
          <h3 class="text-xl md:text-2xl font-bold mb-2 drop-shadow-md">
            Bantu kegiatan lain
          </h3>
          <p class="text-sm md:text-base opacity-90 drop-shadow-md leading-relaxed">
            Support sistem itu penting baik eksternal maupun internal
          </p>
        </div>
      </article>
      {/each}
    </div>
  </div>
</section>