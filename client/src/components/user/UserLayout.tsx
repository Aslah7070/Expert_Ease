
import NavBar from '../landingPage/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../landingPage/Footer'

const UserLayout = () => {
  return (
    <div className=''>
      <NavBar  />
      <main >
        <Outlet /> 
      </main>
      <Footer />
    </div>
  )
}

export default UserLayout
