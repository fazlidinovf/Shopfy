import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Form, RouterProvider } from 'react-router-dom'

import Products from './pages/Products.jsx'
import ProductsDetails from './pages/ProductsDetails.jsx'
import Users from './pages/Users.jsx'
import UsersDetails from './pages/UsersDetails.jsx'
import Quotes from './pages/Quotes.jsx'
import QuotesDetails from './pages/QuotesDetails.jsx'
import Recipes from './pages/Recipes.jsx'
import RecipesDetails from './pages/RecipesDetails.jsx'
import Login from './components/Login.jsx'
import Cart from './pages/Cart.jsx'
import Protected from './components/Protected.jsx'

const router = createBrowserRouter([
  {
  path: '/',
  element: <App />
},
{
  path: '/products',
  element: <Protected><Products/></Protected>
},
{
  path: '/products/:asd',
  element: <Protected><ProductsDetails/></Protected>
},
{
  path: '/users',
  element: <Protected><Users/></Protected>
},
{
  path: '/users/:aasd',
  element: <Protected><UsersDetails/></Protected>
},
{
  path: '/quotes',
  element: <Protected><Quotes/></Protected>
},
{
  path: '/quotes/:assd',
  element: <Protected><QuotesDetails/></Protected>
},
{
  path: '/recipes',
  element: <Protected><Recipes/></Protected>
},
{
  path: '/recipes/:asdd',
  element: <Protected><RecipesDetails/></Protected>
},
{
  path: '/login',
  element: <Login/>
},
{
  path: '/cart',
  element: <Protected><Cart/></Protected>
}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
