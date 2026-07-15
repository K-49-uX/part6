import React from 'react'
import useAnecdoteStore from '../store'

const Filter = () => {
  const setFilter = useAnecdoteStore((state) => state.setFilter)

  const handleChange = (event) => {
    setFilter(event.target.value)
  }

  const style = {
    marginBottom: 20
  }

  return (
    <div style={style} className="filter-container">
      filter <input onChange={handleChange} placeholder="Search anecdotes..." />
    </div>
  )
}

export default Filter