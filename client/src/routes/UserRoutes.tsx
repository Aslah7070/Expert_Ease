
import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import ListExperts from "../components/user/ListExperts"
import UserLayout from "../components/user/UserLayout"
import ExpertDetails from "../components/experts/ExpertDetails"
import UserProfile from "../components/user/UserProfile"
import ApprovalPage from "../components/experts/ApprovExpert"
import ExpertProfile from "../components/experts/Profile"
import NotFound from "../pages/NotFound"




const UserRoutes = () => {
  return (
 <Routes>
   <Route element={<UserLayout/>} >
   <Route  path="/" element={<Home/>} />
    <Route  path="/experts" element={<ListExperts/>} />
    <Route  path="/expert/:id" element={<ExpertDetails/>} />
    <Route  path="/profile" element={<UserProfile/>} />
    <Route  path="/approval" element={<ApprovalPage/>} />
       <Route path='/expert/register'  element={<ExpertProfile/>} />

         <Route path="*" element={<NotFound />} />
   </Route>
 
 </Routes>
  )
}

export default UserRoutes
