import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { BrowserRouter, Routes, Route} from 'react-router'
import PagePrincipal from './pages/PagePrincipal.jsx'
import PageCurso from './pages/PageCurso.jsx'
import PageAlumno from './pages/PageAlumno.jsx'
import LayoutPrincipal from './layouts/LayoutPrincipal.jsx'
import LayoutPlanillas from './layouts/LayoutPlanillas.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<LayoutPrincipal/>}>
        <Route path='/' element={<PagePrincipal/>}/>
      </Route>

      <Route element={<LayoutPlanillas/>}>
        <Route path='/curso' element={<PageCurso/>}/>
      <Route path='/alumno' element={<PageAlumno/>}/>
      </Route>
    </Routes>
  </BrowserRouter>
)
