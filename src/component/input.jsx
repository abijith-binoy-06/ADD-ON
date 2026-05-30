import { useState } from 'react'

export const Input = ({ onSubmit }) => {
  const [inputValue, setInputValue] = useState('')

  // Derive the validation status directly during render
  const isValid = inputValue.trim().length > 3

  const handleChange = (event) => {
    setInputValue(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const text = inputValue.trim()
    if (text.length <= 3) return
    
    if (typeof onSubmit === 'function') onSubmit(text)
    setInputValue('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Enter task"
        value={inputValue}
        onChange={handleChange}
      />
      <button disabled={!isValid} className="submit" type="submit">
        Create
      </button>
    </form>
  )
}