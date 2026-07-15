import { create } from 'zustand'

const useNotificationStore = create((set) => ({
  message: '',

  showNotification: (msg) => {
    set({ message: msg })
    
    setTimeout(() => {
      set({ message: '' })
    }, 5000)
  }
}))

export default useNotificationStore