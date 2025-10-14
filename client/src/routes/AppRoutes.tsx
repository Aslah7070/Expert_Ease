
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import SignUp from '../pages/SignUp'
import About from '../pages/About'
import MainLayout from '../layout/MainLayout'
import { AuthHydrator } from '../redux/hooks/hydrator'
import ProtectedRoute from './ProtectedRoute'
import UserRoutes from './UserRoutes'
import TermsConditions from '../pages/Terms-Conditions'
import { PrivacyPolicy } from '../pages/Privacy-policy'
import RefundPolicey from '../pages/Refund-policy'
import PricingPolicy from '../pages/Pricing-policy'
import FeedbackPolicy from '../pages/Feedback-policy'
import ExpertRoutes from './ExpertRoutes'
import { useAppSelector } from '../redux/hooks/hook'

const AppRoutes = () => {
  const { user,isAuthenticated } = useAppSelector((state) => state.auth);
  <AuthHydrator/>

  return (
  <Routes>
    <Route element={<MainLayout/>}>

        <Route
          path="/"
          element={
            !isAuthenticated ? (
              <Home />
            ) : user?.role === 'CLIENT' ? (
              <Navigate to="/user" replace />
            ) : user?.role === 'DEV' ? (
              <Navigate to="/expert" replace />
            ) : (
              <Home /> 
            )
          }
        />
  
    <Route path='/about' element={<About/>} />
    <Route  path='/privacy-policy' element={<PrivacyPolicy/>} />
    <Route  path='/refund-policy' element={<RefundPolicey/>} />
    <Route  path='/terms-conditions' element={<TermsConditions/>} />
    <Route  path='/pricing-policy' element={<PricingPolicy/>} />
    <Route  path='/feedback-policy' element={<FeedbackPolicy/>} />
 
    </Route>

    <Route path='/login' element={<Login/>} />
    <Route path='/register' element={<SignUp/>} />
    
    <Route  path='/user/*' element={
      <ProtectedRoute  allowedRoles={["CLIENT"]} >
             <UserRoutes/>
      </ProtectedRoute>
    } />

       <Route  path='/expert/*' element={
      <ProtectedRoute  allowedRoles={["DEV"]} >
             <ExpertRoutes/>
      </ProtectedRoute>
    } />
  </Routes>
  )
}

export default AppRoutes
