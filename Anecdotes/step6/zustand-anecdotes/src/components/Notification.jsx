import React from 'react'
import useAnecdoteStore from '../store'

const Notification = () => {
  const notification = useAnecdoteStore((state) => state.notification)

  if (!notification) return null

  return (
    <div className="notification">
      {notification}
    </div>
  )
}

export default Notification