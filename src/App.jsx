import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout'
import Home from './Component/Home'
import About from './Component/About'
import Portfolio from './Component/Portfolio'
import Contact from './Component/Contact'
import Notfound from './Component/Notfound'

const routers = createBrowserRouter([
  {
    path: '/', element: <Layout/>, children: [
  { index: true, element: <Home /> },
  { path: 'about', element: <About /> },
  { path: 'portfolio', element: <Portfolio/> },
  { path: 'contact', element: <Contact />},
  { path: '*', element: <Notfound /> }
]}])
export default function App() {
  return (<>
    <RouterProvider router={routers}></RouterProvider>
  </>
  )
}
