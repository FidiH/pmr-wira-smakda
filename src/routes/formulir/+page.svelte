<script>
  // Data kelas yang tersedia
  const KELAS_LIST = [
    "10 MPLB", "10 AKL 1", "10 AKL 2", 
    "10 TJKT 1", "10 TJKT 2", "11 MPLB", 
    "11 AKL 1", "11 AKL 2", "11 TJKT 1", 
    "11 TJKT 2", "11 TJKT 3"
  ];

  // State aplikasi
  let formRef;
  let isLoading = false;
  let alertMessage = '';
  let alertType = ''; // 'success' atau 'error'

  // Fungsi untuk menampilkan alert
  function showAlert(message, type = 'success') {
    alertMessage = message;
    alertType = type;
    
    // Auto-hide alert setelah 5 detik
    setTimeout(() => {
      alertMessage = '';
      alertType = '';
    }, 5000);
  }

  // Fungsi untuk mengirim formulir
  async function submitForm(e) {
    e.preventDefault();
    
    try {
      // Set status loading
      isLoading = true;
      
      // Ambil data dari form
      const formData = new FormData(e.target);
      const submissionData = {
        nama: formData.get("nama")?.trim(),
        kelas: formData.get("kelas"),
        kontak: formData.get("kontak")?.trim(),
        persyaratan: formData.get("persyaratan") === "on"
      };

      // Validasi data
      if (!submissionData.nama || !submissionData.kelas || !submissionData.kontak) {
        throw new Error('Semua field harus diisi!');
      }

      if (!submissionData.persyaratan) {
        throw new Error('Anda harus menyetujui persyaratan!');
      }

      // Kirim data ke server
      const response = await fetch("/formulir", {
        method: "POST",
        body: JSON.stringify(submissionData),
        headers: {
          "Content-Type": "application/json"
        }
      });

      // Handle response
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        // Reset form dan tampilkan sukses
        formRef.reset();
        showAlert('Formulir berhasil dikirim!', 'success');
      } else {
        throw new Error(result.message || 'Terjadi kesalahan saat mengirim formulir');
      }

    } catch (error) {
      // Handle error
      console.error('Error submitting form:', error);
      showAlert(
        error.message || 'Terjadi kesalahan. Periksa koneksi internet atau hubungi admin.', 
        'error'
      );
    } finally {
      // Reset loading status
      isLoading = false;
    }
  }
</script>

<!-- Alert Component -->
{#if alertMessage}
  <section 
    class="py-3 px-4 rounded-lg mt-7 mx-7 leading-5 transition-all duration-300 
           {alertType === 'success' 
             ? 'bg-green-100 text-green-800 ring-green-300' 
             : 'bg-red-100 text-red-800 ring-red-300'} 
           ring-1 shadow-lg"
    role="alert"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        {#if alertType === 'success'}
          <!-- Icon Success -->
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
        {:else}
          <!-- Icon Error -->
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
          </svg>
        {/if}
        <div>
          <h2 class="font-semibold">
            {alertType === 'success' ? 'Berhasil!' : 'Perhatian!'}
          </h2>
          <p class="text-sm mt-1">{alertMessage}</p>
        </div>
      </div>
      <!-- Close Button -->
      <button 
        on:click={() => alertMessage = ''}
        class="text-gray-500 hover:text-gray-700 transition-colors"
        aria-label="Tutup alert"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>
  </section>
{/if}

<!-- Form Component -->
<form class="px-7 py-5 space-y-4" on:submit={submitForm} bind:this={formRef}>
  <!-- Header Form -->
  <div class="mb-6">
    <h1 class="font-semibold text-lg text-gray-800">Formulir Tingkat Lanjut</h1>
    <p class="text-2xl font-bold leading-7 text-gray-900 mt-2">
      Who's the next generation?...
    </p>
    <p class="pl-16 font-semibold text-sm text-gray-600 mt-1">
      —— Are you ready?
    </p>
  </div>

  <!-- Input Nama -->
  <div>
    <label for="nama" class="block text-sm font-medium text-gray-700 mb-1">
      Nama Lengkap *
    </label>
    <input 
      id="nama"
      class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-red-300 transition-colors"
      name="nama" 
      type="text" 
      minlength="5"
      placeholder="Masukkan nama lengkap"
      required
      disabled={isLoading}
    >
  </div>

  <!-- Input Kontak WhatsApp -->
  <div>
    <label for="kontak" class="block text-sm font-medium text-gray-700 mb-1">
      Nomor WhatsApp *
    </label>
    <input 
      id="kontak"
      minlength="5"
      class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-red-300 transition-colors"
      name="kontak" 
      type="tel" 
      placeholder="Contoh: 081234567890"
      required
      disabled={isLoading}
    >
  </div>

  <!-- Dropdown Kelas -->
  <div>
    <label for="kelas" class="block text-sm font-medium text-gray-700 mb-1">
      Kelas *
    </label>
    <select 
      id="kelas"
      class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-red-300 transition-colors bg-white"
      name="kelas" 
      required
      disabled={isLoading}
    >
      <option value="">-- Pilih Kelas --</option>
      {#each KELAS_LIST as kls}
        <option value={kls}>{kls}</option>
      {/each}
    </select>
  </div>

  <!-- Checkbox Persyaratan -->
  <div class="flex items-start space-x-2 pt-2">
    <input 
      id="persyaratan"
      class="mt-1 accent-red-300 focus:ring-red-300"
      name="persyaratan" 
      type="checkbox" 
      required
      disabled={isLoading}
    >
    <label for="persyaratan" class="text-sm text-gray-700 leading-5">
      Saya bersedia mengikuti proses seleksi tingkat lanjut dan menyetujui semua persyaratan yang berlaku.
    </label>
  </div>

  <!-- Submit Button -->
  <div class="pt-4">
    <button 
      class="w-full py-2.5 px-4 bg-red-300 hover:bg-red-600 disabled:bg-gray-400 text-white font-semibold rounded-lg shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
      type="submit" 
      disabled={isLoading}
    >
      {#if isLoading}
        <span class="flex items-center justify-center">
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Mengirim...
        </span>
      {:else}
        Kirim Formulir
      {/if}
    </button>
  </div>

  <!-- Catatan -->
  <p class="text-xs text-gray-500 text-center mt-4">
    * Menandakan field yang wajib diisi
  </p>
</form>

<style>
  /* Tambahan styling untuk improve UX */
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
</style>