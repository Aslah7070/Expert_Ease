
import { SidebarProvider, SidebarTrigger } from "../ui/sidebar"

import { Outlet } from "react-router-dom"
import { AppSidebar } from "../re_usables/Sidebar"

const ExpertLayout = () => {
//   const location = useLocation()

  return (
    <div>
      <SidebarProvider>
        <div className="flex h-screen w-screen bg-gradient-to-r from-blue-100 to-blue-200 ">
            <AppSidebar/>
          <div className="flex flex-col flex-1 overflow-hidden">
                     <SidebarTrigger className=" mr-2 text-gray-600 hover:text-gray-900" />
            <main className="flex-1 overflow-auto">
              <Outlet />
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  )
}

export default ExpertLayout
