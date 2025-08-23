
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import SignUp from '../pages/SignUp'
import About from '../pages/About'
import MainLayout from '../layout/MainLayout'
import { AuthHydrator } from '../redux/hooks/hydrator'
import ProtectedRoute from './ProtectedRoute'
import UserRoutes from './UserRoutes'
import ExpertProfile from '../components/experts/Profile'
import TermsConditions from '../pages/Terms-Conditions'

const AppRoutes = () => {
  <AuthHydrator/>
  return (
  <Routes>
    <Route element={<MainLayout/>}>
    <Route path='/' element={<Home/>} />
  
    <Route path='/about' element={<About/>} />
    <Route  path='/terms-plicy' element={<TermsConditions/>} />
    <Route path='/expert/register'  element={<ExpertProfile/>} />
    </Route>

    <Route path='/login' element={<Login/>} />
    <Route path='/register' element={<SignUp/>} />
    
    <Route  path='/user/*' element={
      <ProtectedRoute  allowedRoles={["CLIENT"]} >
             <UserRoutes/>
      </ProtectedRoute>
    } />
  </Routes>
  )
}

export default AppRoutes
