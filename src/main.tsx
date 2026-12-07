import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './pages/home.tsx'
import MP3Tagger from './pages/projects/mp3tagger/mp3tagger.tsx'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/projects/mp3tagger', element: <MP3Tagger /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
