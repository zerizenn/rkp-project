import { useMemo, useState } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Button from '@mui/material/Button'
import getTheme from './theme/theme'
import { Link, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store'
import Login from './pages/Login'
import Visits from './pages/Visits'
import About from './pages/About'
import Search from './pages/Search'

function App() {
  const [mode, setMode] = useState('light')

  const theme = useMemo(() => getTheme(mode), [mode])

  return (
  <ThemeProvider theme={theme}>
  <CssBaseline />
    <Provider store={store}>
      <div className="app">
        <header className="site-header">
          <Link to="/about" className="site-logo">
            VetClinic
          </Link>

          <nav className="site-nav">
            <Link to="/login">Вход</Link>
            <Link to="/visits">Приёмы</Link>
            <Link to="/search">Поиск приёмов</Link>
            <Link to="/about">О нас</Link>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
            >
              {mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}
            </Button>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/about" replace />} />

            <Route path="/login" element={<Login />} />

            <Route path="/visits" element={<Visits />} />
            <Route path="/about" element={<About />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>
      </div>
    </Provider>
  </ThemeProvider>
)}

export default App