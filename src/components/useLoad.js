import { ref, onMounted } from 'vue'

// useLoad runs an async loader on mount and exposes data/loading/error.
// `reload()` runs it again (after a mutation, for example).
export function useLoad(loader, initial = null) {
  const data = ref(initial)
  const loading = ref(true)
  const error = ref('')
  async function reload() {
    loading.value = true
    error.value = ''
    try {
      data.value = await loader()
    } catch (e) {
      error.value = e.status === 404 ? 'Data tidak ditemukan.' : 'Data gagal dimuat. Silakan periksa koneksi Anda.'
    } finally {
      loading.value = false
    }
  }
  onMounted(reload)
  return { data, loading, error, reload }
}
