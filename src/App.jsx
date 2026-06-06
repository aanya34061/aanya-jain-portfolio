import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-dark text-white selection:bg-primary selection:text-white">
          <AppRoutes />
        </div>
      </Router>
    </ErrorBoundary>
  )
}

export default App
