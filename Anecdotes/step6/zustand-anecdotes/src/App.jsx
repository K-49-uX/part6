import React, { useEffect } from 'react'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import Notification from './components/Notification'
import useAnecdoteStore from './store'

const App = () => {
  const setAnecdotes = useAnecdoteStore((state) => state.setAnecdotes)

  // Fetch initial anecdotes using the Fetch API on startup
  useEffect(() => {
    fetch('http://localhost:3001/anecdotes')
      .then((response) => response.json())
      .then((data) => {
        setAnecdotes(data) // Populate store with server data
      })
      .catch((error) => console.error('Error fetching data:', error))
  }, [setAnecdotes])

  return (
    <div>
      <h2>Anecdotes</h2>
      <Notification />
      <Filter />
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App