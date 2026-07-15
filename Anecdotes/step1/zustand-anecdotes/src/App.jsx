import React from 'react'
import useAnecdoteStore from './store'

const App = () => {
  // Subscribe to the anecdotes array and the vote action from our store
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const voteAnecdote = useAnecdoteStore((state) => state.voteAnecdote)

  const handleVote = (id) => {
    voteAnecdote(id)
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

      {/* Placeholder structure for the upcoming 6.3 creation task */}
      <h3>create new</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <input type="text" placeholder="Type a brilliant anecdote..." disabled />
        </div>
        <button type="submit" disabled style={{ backgroundColor: '#9ca3af', cursor: 'not-allowed' }}>
          create
        </button>
      </form>
    </div>
  )
}

export default App