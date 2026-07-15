import { create } from 'zustand'

const useNotificationStore = create((set) => ({
  message: '',

  // Action to display a message and automatically clear it after a delay
  showNotification: (msg) => {
    set({ message: msg })
    
    // Clear the notification after 5 seconds
    setTimeout(() => {
      set({ message: '' })
    }, 5000)
  }
}))

export default useNotificationStore