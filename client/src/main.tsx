import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.ts'
import SmoothFollower from './components/ui/SmoothFollower.tsx'

createRoot(document.getElementById('root')!).render(
  // Talkspert 
  <StrictMode>
    <Provider store={store}>
      <SmoothFollower/>
      
           <App />
    </Provider>
    
  </StrictMode>,
)
