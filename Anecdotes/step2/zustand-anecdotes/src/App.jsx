import React from 'react'
import useAnecdoteStore from './store'

const App = () => {
  // Subscribe to state and actions from the global Zustand store
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const voteAnecdote = useAnecdoteStore((state) => state.voteAnecdote)
  const createAnecdote = useAnecdoteStore((state) => state.createAnecdote)

  const handleVote = (id) => {
    voteAnecdote(id)
  }

  const addAnecdote = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    
    // Prevent creating empty items
    if (content.trim()) {
      createAnecdote(content)
      event.target.anecdote.value = '' // Clear input field safely after creation
    }
  }

  return (
    <div>
      <h2>Anecdotes</h2>
      
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id} className="anecdote-item">
          <div className="anecdote-content">
            {anecdote.content}
          </div>
          <div className="vote-container">
            <span>has <strong>{anecdote.votes}</strong> votes</span>
            <button onClick={() => handleVote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}

      <h3>create new</h3>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdote" type="text" placeholder="Type a brilliant anecdote..." />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default App