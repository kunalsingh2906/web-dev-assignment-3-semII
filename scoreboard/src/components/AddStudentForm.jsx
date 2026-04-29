import { useState } from 'react'
import './AddStudentForm.css'

function AddStudentForm({ onAdd }) {
  const [name, setName]       = useState('')
  const [score, setScore]     = useState('')
  const [nameErr, setNameErr] = useState('')
  const [scoreErr, setScoreErr] = useState('')
  const [flash, setFlash]     = useState('')

  function validate() {
    let ok = true
    if (!name.trim()) { setNameErr('Name is required.'); ok = false }
    else if (name.trim().length < 2) { setNameErr('At least 2 characters.'); ok = false }
    else setNameErr('')

    const n = parseInt(score, 10)
    if (score === '') { setScoreErr('Score is required.'); ok = false }
    else if (isNaN(n) || n < 0 || n > 100) { setScoreErr('Enter 0–100.'); ok = false }
    else setScoreErr('')

    return ok
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onAdd(name.trim(), parseInt(score, 10))
    setFlash(`"${name.trim()}" added!`)
    setName('')
    setScore('')
    setTimeout(() => setFlash(''), 2500)
  }

  return (
    <div className="form-card">
      <div className="form-head">
        <div>
          <p className="form-label">New Entry</p>
          <h2 className="form-title">Add Student</h2>
        </div>
        {flash && <span className="form-flash">✓ {flash}</span>}
      </div>

      <form className="form-body" onSubmit={handleSubmit} noValidate>
        <div className={`field ${nameErr ? 'field--err' : ''}`}>
          <label htmlFor="f-name">Student Name</label>
          <input
            id="f-name"
            type="text"
            placeholder="e.g. Riya Sharma"
            value={name}
            onChange={e => { setName(e.target.value); if (nameErr) setNameErr('') }}
          />
          {nameErr && <span className="field-err">{nameErr}</span>}
        </div>

        <div className={`field field--sm ${scoreErr ? 'field--err' : ''}`}>
          <label htmlFor="f-score">Score <span>(0–100)</span></label>
          <input
            id="f-score"
            type="number"
            min="0"
            max="100"
            placeholder="e.g. 72"
            value={score}
            onChange={e => { setScore(e.target.value); if (scoreErr) setScoreErr('') }}
          />
          {scoreErr && <span className="field-err">{scoreErr}</span>}
        </div>

        <button type="submit" className="form-submit">+ Add Student</button>
      </form>
    </div>
  )
}

export default AddStudentForm
