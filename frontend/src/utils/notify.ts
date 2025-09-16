import Swal from 'sweetalert2'

// toast (top-right)
export const toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  timer: 2500,
  timerProgressBar: true,
  showConfirmButton: false,
})

export const alertSuccess = (title: string, text?: string) =>
  Swal.fire({ icon: 'success', title, text })

export const alertError = (title: string, text?: string) =>
  Swal.fire({ icon: 'error', title, text })

