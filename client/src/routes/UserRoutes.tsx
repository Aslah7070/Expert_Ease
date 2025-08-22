import { Home } from "lucide-react"
import { Route, Routes } from "react-router-dom"


const UserRoutes = () => {
  return (
 <Routes>
    <Route  path="/" element={<Home/>} />
 </Routes>
  )
}

export default UserRoutes
