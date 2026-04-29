import { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'

const initialData = [
  { id: 1, name: 'Marcus Johnson',  score: 85 },
  { id: 2, name: 'Layla Hassan',    score: 29 },
  { id: 3, name: 'Chen Wei',        score: 76 },
  { id: 4, name: 'Sofia Russo',     score: 43 },
  { id: 5, name: 'James Okafor',    score: 12 },
]

let nextId = initialData.length + 1

function App() {
  const [students, setStudents] = useState(initialData)

  function handleUpdate(id, newScore) {
    setStudents(prev =>
      prev.map(s => s.id === id ? { ...s, score: newScore } : s)
    )
  }

  function handleAdd(name, score) {
    setStudents(prev => [...prev, { id: nextId++, name, score }])
  }

  return (
    <div className="shell">
      <Header count={students.length} />
      <StudentTable students={students} onUpdate={handleUpdate} />
      <AddStudentForm onAdd={handleAdd} />
    </div>
  )
}

export default App
