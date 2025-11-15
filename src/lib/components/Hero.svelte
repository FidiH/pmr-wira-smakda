<script>
import Indicator from "./Indicator.svelte"
</script>

<section class="p-7 pb-36 py-44 w-full bg-red-200 bg-[url(/bg.jpg)] bg-bottom bg-cover text-white drop-shadow-sm">
  <!--layer semi hitam transparent-->
  <div class="bg-[radial-gradient(ellipse_at_center_right,_var(--tw-gradient-stops))] from-transparent to-slate-600/80 h-64 w-64 top-0 left-0 w-screen h-full absolute"></div>
  <!--konten-->
  <div class="relative">
    <h1 class="text-4xl font-semibold">Langkah kecil untuk <span class="bg-gradient-to-br from-red-200 to-orange-200 drop-shadow-sm rounded-xl">membangun</span> pondasi besar</h1>
    <p>
      Kenal lebih dekat dengan ekskul kami
    </p>
    <a href="/#tentang" class="py-1 px-3 mt-5 font-semibold w-fit block font-semibold rounded bg-white shadow relative">
      <span class="text-black">
        Jelajahi
      </span>
       <span class="absolute top-0 right-0 -m-1 ">
        <Indicator/>
        </span>
    </a>
  </div>
</section>