import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// 1. 페이지 컴포넌트들을 불러옴
import App from './App.jsx' // Home 
import CategoryPage from './pages/CategoryPage.jsx'
import PricePage from './pages/PricePage.jsx'
import SortingPage from './pages/SortingPage.jsx'

// 2. 경로와 컴포넌트를 매칭
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
  },
  {
    path: "/category",
    element: <CategoryPage />,
  },
  {
    path: "/price",
    element: <PricePage />,
  },
  {
    path: "/sorting",
    element: <SortingPage />,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
 
    <RouterProvider router={router} />
  </StrictMode>,
)