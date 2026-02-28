import Header from './components/Header'
import LoginForm from './components/LoginForm'
import Menu from './components/Menu'
import About from './About'
import './bootstrap.css'
import './style.css'
import PhoneOrder from './components/PhoneOrder'

import{ Routes, Route } from 'react-router-dom'



function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header title="Login" image="/download.jpg" />
              <LoginForm />
            </>
          }
        />

        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/phone/:id" element={<PhoneOrder />} />

      </Routes>
    </>
  )
}

export default App
