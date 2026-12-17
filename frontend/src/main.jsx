import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './styles/globals.css'
import router from './router.jsx'
import { ThemeProvider, ToastProvider, AuthProvider, NotificationProvider, ReservationProvider, CartProvider } from './contexts'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <NotificationProvider>
            <ReservationProvider>
              <CartProvider>
                <RouterProvider router={router} />
              </CartProvider>
            </ReservationProvider>
          </NotificationProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
)

// Service worker para uso sin conexión (solo en producción y respetando la ruta base).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}
