
import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import ListExperts from "../components/user/ListExperts"
import UserLayout from "../components/user/UserLayout"
import ExpertDetails from "../components/experts/ExpertDetails"
import UserProfile from "../components/user/UserProfile"



const UserRoutes = () => {
  return (
 <Routes>
   <Route element={<UserLayout/>} >
   <Route  path="/" element={<Home/>} />
    <Route  path="/experts" element={<ListExperts/>} />
    <Route  path="/expert/:id" element={<ExpertDetails/>} />
    <Route  path="/profile" element={<UserProfile/>} />
   </Route>
 
 </Routes>
  )
}

export default UserRoutes
