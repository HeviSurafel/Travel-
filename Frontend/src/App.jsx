import {Routes, Route} from 'react-router-dom'
import HomePage from "./Pages/HomePage"
import Login from './Pages/Login'
import Register from './Pages/Register'
import AboutUs from './Pages/AboutUs'
import Layout from './Layout/Layout'
import Blog from './Pages/Blog'
import Packages from './Pages/Packages'
import PackageDetail from './Components/PackageDetail'
import Destinations from './Pages/Destinations'
import ContactUs from './Components/ContactUs'
import BlogDetail from './Pages/BlogDetail'
import {Toaster} from 'react-hot-toast'
function App() {
  return (
   <>
    <Routes>
      <Route path ="/" element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route  path='/about' element={<AboutUs />}/>
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/detail/:id" element={<BlogDetail />} />
      <Route path="/contactus" element={<ContactUs />}/>
      <Route path="destinations" element={<Destinations />}/>
      <Route path="/packages" element={<Packages />} />
      <Route path="/packages/detail/:id" element={<PackageDetail />} />
      </Route>
    </Routes>
    <Toaster />
   </>
  )
}

export default App
