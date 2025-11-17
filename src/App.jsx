import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import CommonLayout from './Pages/CommonUser/Layout/CommonLayout'
import Home from './Pages/CommonUser/Home/Home'
import Shop from './Pages/CommonUser/Shop/Shop'
import AdminLayout from './components/Admin/Layout/AdminLayout'
import Dashboard from './components/Admin/Dashboard/Dashboard'
import ManageOrders from './components/Admin/ManageOrders/ManageOrders'
import Carts from './Pages/CommonUser/Carts/Carts'


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        {/* common users routes */}

        <Route path='/' element={<CommonLayout />}>
          <Route index element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/carts' element={<Carts />} />
        </Route>


      {/* admin routes */}
      <Route path='/dashboard' element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='/dashboard/manage.orders' element={<ManageOrders />} />
        </Route>

    </Routes>
</BrowserRouter >
  )
}

export default App
