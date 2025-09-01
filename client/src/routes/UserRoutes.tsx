
import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import ListExperts from "../components/user/ListExperts"
import UserLayout from "../components/user/UserLayout"



const UserRoutes = () => {
  return (
 <Routes>
   <Route element={<UserLayout/>} >
   <Route  path="/" element={<Home/>} />
    <Route  path="/experts" element={<ListExperts/>} />
   </Route>
 
 </Routes>
  )
}

export default UserRoutes
