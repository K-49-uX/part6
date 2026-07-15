import React from 'react'
import { useNotificationValue } from '../NotificationContext'

const Notification = () => {
  const message = useNotificationValue()

  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 5,
    backgroundColor: '#f0fdf4',
    borderColor: '#16a34a'
  }
  
  if (!message) return null

  return (
    <div style={style}>
      {message}
    </div>
  )
}

export default Notification