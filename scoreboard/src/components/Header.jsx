import './Header.css'

function Header({ count }) {
  return (
    <header className="header">
      <div className="header-left">
        <span className="header-course">Web Dev II · Unit 3</span>
        <h1 className="header-title">Student <span>Scoreboard</span></h1>
        <p className="header-sub">Track performance & update scores in real time</p>
      </div>
      <div className="header-badge">
        <span className="badge-n">{count}</span>
        <span className="badge-lbl">students</span>
      </div>
    </header>
  )
}

export default Header
