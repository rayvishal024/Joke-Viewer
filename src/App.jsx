import './App.css'

const response = await fetch('https://api.freeapi.app/api/v1/public/randomjokes')
const data = await response.json()
const jokes = data.data.data;

function App() {
  return (
    <div className="container">
      <header className="main-header">
        <h1>Joke<span>Stack</span></h1>
        <p>Premium humor for developers.</p>
      </header>

      <div className="grid">
        {jokes.map((joke) => (
          <div className="card" key={joke.id}>
            <div className="tags">
              {joke.categories.map((cat, i) => (
                <span key={i} className="tag">{cat}</span>
              ))}
            </div>

            <p className="content">{joke.content}</p>

            <div className="footer">
              <span className="id">#{joke.id.toString().slice(-4)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App