<script>

  let kelas = ["10 MPLB", "10 AKL 1", "10 AKL 2", "10 TJKT 1", "10 TJKT 2", "11 MPLB", "11 AKL 1", "11 AKL 2", "11 TJKT 1", "11 TJKT 2", "11 TJKT 3"]

  let formulir
  let loading
  let status
  async function kirimFormulir(e){
  e.preventDefault()
  let form = new FormData(e.target)
  loading = true
  let data = {
  nama: form.get("nama"),
  kelas: form.get("kelas"),
  kontak: form.get("kontak"),
  persyaratan: form.get("persyaratan") === "on"
  }
  formulir.reset()

  let res = await fetch("/formulir", {
  method: "POST",
  body: JSON.stringify(data),
  headers: {
  "Content-Type": "application/json"
  }
  })

  let hasil = await res.json()
  if(hasil.success){
    status = hasil.success
  }else{
    status = false
  }
  setTimeout(() => {
  status = false
  }, 5000)
  if (status){
  loading = false
  }
  }

</script>

<section class="py-2 px-4 rounded-lg mt-7 mx-7 text-sky-900 ring-sky-300 bg-sky-200 ring leading-5 {status ? '' : '-translate-y-[150%] hidden'}">
  <h1 class="font-semibold">Informasi</h1>
  <p class="text-sm">
    {status? 'Telah Terkirim' : 'Perisak koneksimu atau hubungi admin'}
  </p>
</section>

<form class="px-7 py-5" on:submit={kirimFormulir} bind:this={formulir}>
  <h1 class="font-semibold">Formulir tingkat lanjut</h1>
  <p class="text-3xl font-bold leading-7">
    who's the next generation?...
  </p>
  <p class="pl-16 font-semibold text-sm">
    —— Are you ready?
  </p>

  <input class="ring-1 mt-5 ring-red-400 py-1 px-2 w-full shadow rounded" name="nama" type="text" placeholder="Nama" required>
  <input class="ring-1 my-5 ring-red-400 py-1 px-2 w-full shadow rounded" name="kontak" type="tel" placeholder="Nomor Whatsapp" required>

  <select required class="ring-1 ring-red-400 py-1 px-2 w-fit rounded bg-white shadow" name="kelas" id="kelas">
    <option value="">--Kelas--</option>
    {#each kelas as kls}
    <option value="{kls}">{kls}</option>
    {/each}
  </select>

  <span class="block flex items-center mt-3">
    <input class="accent-red-400 mr-2" required type="checkbox" name="persyaratan" id="persyaratan">
    <label for="persyaratan">Saya bersedia ikut seleksi tingkat lanjut</label>
  </span>

  <button class="mt-10 py-1 px-3 bg-red-200 font-bold hover:bg-red-400 rounded-lg drop-shadow" disabled={loading} type="submit">{loading ? 'mengirim...': 'kirim'}</button>
</form>