import { useState } from 'react'
import './StudentRow.css'

function StudentRow({ student, index, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [tempScore, setTempScore] = useState(student.score)
  const [highlighted, setHighlighted] = useState(false)

  const passing = student.score >= 40

  function saveScore() {
    const val = parseInt(tempScore, 10)
    if (isNaN(val) || val < 0 || val > 100) return
    onUpdate(student.id, val)
    setEditing(false)
    setHighlighted(true)
    setTimeout(() => setHighlighted(false), 1000)
  }

  function handleKey(e) {
    if (e.key === 'Enter') saveScore()
    if (e.key === 'Escape') { setEditing(false); setTempScore(student.score) }
  }

  return (
    <tr className={`srow ${highlighted ? 'srow--hl' : ''}`}>

      <td className="td-num">
        <span className="row-num">{index + 1}</span>
      </td>

      <td className="td-name">{student.name}</td>

      <td className="td-score">
        {editing ? (
          <input
            className="score-inp"
            type="number"
            min="0"
            max="100"
            value={tempScore}
            onChange={e => setTempScore(e.target.value)}
            onKeyDown={handleKey}
            autoFocus
          />
        ) : (
          <span className="score-val">{student.score}</span>
        )}
      </td>

      <td className="td-status">
        <span className={`status ${passing ? 'status--pass' : 'status--fail'}`}>
          {passing ? 'Pass' : 'Fail'}
        </span>
      </td>

      <td className="td-actions">
        {editing ? (
          <>
            <button className="btn btn-save" onClick={saveScore}>Save</button>
            <button className="btn btn-cancel" onClick={() => { setEditing(false); setTempScore(student.score) }}>Cancel</button>
          </>
        ) : (
          <button className="btn btn-edit" onClick={() => { setTempScore(student.score); setEditing(true) }}>
            Edit
          </button>
        )}
      </td>

    </tr>
  )
}

export default StudentRow
