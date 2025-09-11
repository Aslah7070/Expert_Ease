
import { Route, Routes } from "react-router-dom"
import UserLayout from "../components/user/UserLayout"

import ExpertCentralDashboard from "../components/experts/dashboard/Dashboard"





const ExpertRoutes = () => {
  return (
 <Routes>
   <Route element={<UserLayout/>} >
   <Route  path="/" element={<ExpertCentralDashboard/>} />
    {/* <Route  path="/experts" element={<ListExperts/>} />
    <Route  path="/expert/:id" element={<ExpertDetails/>} />
    <Route  path="/profile" element={<UserProfile/>} />
    <Route  path="/approval" element={<ApprovalPage/>} />
       <Route path='/expert/register'  element={<ExpertProfile/>} /> */}
   </Route>
 
 </Routes>
  )
}

export default ExpertRoutes
