import React from 'react'
import useNotificationStore from '../notificationStore'

const Notification = () => {
  const message = useNotificationStore((state) => state.message)

  // Explicit inline styling from the task blueprint
  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 10
  }

  // If there is no active notification message, do not render anything
  if (!message) return null

  return (
    <div style={style}>
      {message}
    </div>
  )
}

export default Notification