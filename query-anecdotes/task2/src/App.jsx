import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getAnecdotes } from './requests'
import AnecdoteForm from './components/AnecdoteForm'

const App = () => {
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: 1
  })

  if (result.isPending) {
    return <div>loading data...</div>
  }

  if (result.isError) {
    return <div>anecdote service not available due to problems in server</div>
  }

  const anecdotes = result.data

  const handleVote = (anecdote) => {
    console.log('vote clicked:', anecdote)
  }

  return (
    <div>
      <h3>Anecdote app</h3>
    
      <AnecdoteForm />
    
      {anecdotes.map(anecdote =>
        <div key={anecdote.id} style={{ marginBottom: 10 }}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)} style={{ marginLeft: 5 }}>vote</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App