
import { Route, Routes } from "react-router-dom"

import { ExpertCentralDashboard } from "../components/experts/dashboard/Dashboard"
import ExpertSlots from "../components/experts/dashboard/ExpertSlots"
import ExpertLayout from "../components/experts/ExpertLayout"







const ExpertRoutes = () => {
  return (
 <Routes>
   <Route element={<ExpertLayout/>} >
   <Route  path="/" element={<ExpertCentralDashboard/>} />
   <Route  path="/slots" element={<ExpertSlots/>} />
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
