import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { Tasks } from './component/tasks.jsx'
import { Navbar } from './component/navbar.jsx'

function App() {
  return (
    // Wrap the entire component in BrowserRouter
    <BrowserRouter>
      <div className="App">
          <header>
              <Navbar />
          </header>
          <main>
              <Tasks />
          </main>
      </div>
    </BrowserRouter>
  )
}

export default App;