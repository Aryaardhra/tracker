import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'
import { RouterProvider } from 'react-router-dom'
import router from './routes/router.jsx'
createRoot(document.getElementById('root')).render(
<>
 <Toaster 
 position="top-right"
 toastOptions={{style: { zIndex: 99999 }}}
 />
 <RouterProvider router={router} /> 

</>
)
