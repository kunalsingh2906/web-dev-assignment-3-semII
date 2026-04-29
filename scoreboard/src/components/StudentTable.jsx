import StudentRow from './StudentRow'
import './StudentTable.css'

function StudentTable({ students, onUpdate }) {
  const passCount = students.filter(s => s.score >= 40).length
  const avg = students.length
    ? Math.round(students.reduce((s, r) => s + r.score, 0) / students.length)
    : 0

  if (students.length === 0) {
    return (
      <div className="table-card">
        <div className="empty">
          <span className="empty-icon">📋</span>
          <p>No students yet — add one below!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="table-card">
      <div className="table-bar">
        <span className="bar-item">Total <strong>{students.length}</strong></span>
        <span className="bar-sep">|</span>
        <span className="bar-item pass-txt">Passing <strong>{passCount}</strong></span>
        <span className="bar-sep">|</span>
        <span className="bar-item fail-txt">Failing <strong>{students.length - passCount}</strong></span>
        <span className="bar-sep">|</span>
        <span className="bar-item">Avg <strong>{avg}</strong></span>
      </div>

      <div className="table-scroll">
        <table className="stable">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Score</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <StudentRow key={s.id} student={s} index={i} onUpdate={onUpdate} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentTable
