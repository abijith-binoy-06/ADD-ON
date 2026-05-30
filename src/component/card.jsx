import React from 'react'

export const Card = ({ text, onComplete }) => {
  const handleComplete = () => {
    if (typeof onComplete === 'function') {
      onComplete()
    }
  }
  return (
    <div className="card">
      <p>{text}</p>
      <button onClick={handleComplete}>Complete</button>
    </div>
  )
}
