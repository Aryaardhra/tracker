import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Toaster } from 'react-hot-toast'
import { RouterProvider } from 'react-router-dom'
import router from './routes/router.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { EquipmentProvider } from './context/EquipmentContext.jsx'
createRoot(document.getElementById('root')).render(
<>
<AuthProvider>
<EquipmentProvider>
 <Toaster 
 position="top-right"
 toastOptions={{style: { zIndex: 99999 }}}
 />
 <RouterProvider router={router} /> 
 </EquipmentProvider>
</AuthProvider>
</>
)
