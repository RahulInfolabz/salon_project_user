import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import About from './pages/About'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Categories from './pages/Categories'
import Services from './pages/Services'
import SubcategoryByCategory from './pages/SubcategoriesByCategory'
import ServicesBySubcategory from './pages/ServicesBySubcategory'
import ServiceDetails from './pages/ServiceDetails'
import "./style.css";
import Profile from './pages/Profile'

function App() {
  return (
    <>
      <BrowserRouter>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='/categories' element={<Categories />} />
          <Route path='/services' element={<Services />} />
          <Route path='/subcategoriesbycategory/:id' element={<SubcategoryByCategory />} />
          <Route path='/servicesbysubcategory/:id' element={<ServicesBySubcategory />} />
          <Route path='/servicesdetails/:id' element={<ServiceDetails />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
