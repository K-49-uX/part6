import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    message: '',
    timeoutId: null
  },
  reducers: {
    setNotificationText(state, action) {
      state.message = action.payload
    },
    setTimeoutId(state, action) {
      state.timeoutId = action.payload
    },
    clearNotification(state) {
      state.message = ''
      state.timeoutId = null
    }
  }
})

export const { setNotificationText, setTimeoutId, clearNotification } = notificationSlice.actions

// Asynchronous thunk to set and automatically clear notifications
// Usage: dispatch(setNotification('my message', 5))
export const setNotification = (message, seconds = 5) => {
  return async (dispatch, getState) => {
    const currentTimeoutId = getState().notification.timeoutId

    // Clear any existing active timer to prevent premature clearing
    if (currentTimeoutId) {
      clearTimeout(currentTimeoutId)
    }

    // Display the notification text immediately
    dispatch(setNotificationText(message))

    // Set a new timer to clear the notification
    const newTimeoutId = setTimeout(() => {
      dispatch(clearNotification())
    }, seconds * 1000)

    // Store the timeout ID in Redux state
    dispatch(setTimeoutId(newTimeoutId))
  }
}

export default notificationSlice.reducer