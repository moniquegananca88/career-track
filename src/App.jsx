import './App.css'

function App() {
  const applications = [
    { id: 1, company: 'Nubank', role: 'Frontend Developer', status: 'Applied' },
    { id: 2, company: 'Spotify', role: 'React Developer', status: 'Interview' },
    { id: 3, company: 'RemoteHub', role: 'Junior Frontend', status: 'Test' },
  ]

  return (
    <main className="app">
      <aside className="sidebar">
        <h2>Career Track</h2>
        <nav>
          <a href="#">Dashboard</a>
          <a href="#">Applications</a>
          <a href="#">Analytics</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      <section className="content">
        <header className="header">
          <div>
            <p>Welcome back, Monique</p>
            <h1>Job Search Dashboard</h1>
          </div>
          <button>+ Add application</button>
        </header>

        <section className="cards">
          <article>
            <span>Total Applications</span>
            <strong>24</strong>
          </article>
          <article>
            <span>Interviews</span>
            <strong>6</strong>
          </article>
          <article>
            <span>Tests</span>
            <strong>3</strong>
          </article>
          <article>
            <span>Offers</span>
            <strong>1</strong>
          </article>
        </section>

        <section className="panel">
          <h2>Recent Applications</h2>

          <div className="table">
            {applications.map((application) => (
              <div className="row" key={application.id}>
                <div>
                  <strong>{application.role}</strong>
                  <span>{application.company}</span>
                </div>
                <span className="status">{application.status}</span>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  )
}

export default App