import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuBadge,
  useSidebar,
} from "../ui/sidebar";
import { Home, Calendar, FileText, Inbox, Settings, Video } from "lucide-react";
const items = [
  { title: "Dashboard", url: "/expert", icon: Home },
  { title: "Slots", url: "/expert/slots", icon: Calendar },
  { title: "Task Management", url: "/expert/tasks", icon: FileText },
  { title: "Messages", url: "/expert/chat", icon: Inbox, badge: 0 },
  { title: "Meetings", url: "/expert/meeting", icon: Video },
  { title: "Settings", url: "/expert/profile", icon: Settings },
];

export function   AppSidebar() {
  const location = useLocation();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="
        h-screen  
        border-none 
        bg-white 
        shadow-lg shadow-gray-600
         pt-12
      "
    >
      <SidebarContent className="flex flex-col   h-96">
        <SidebarHeader className="px-14 py-3 border-none ">
          {/* <div className="flex items-center space-x-2">
            <img
              src={IMAGES.navBarLogo}
              alt="Logo"
              className="h-12 w-auto"
            />
          </div> */}
        </SidebarHeader>

        <SidebarGroup className="flex-1 overflow-y-auto">
          <SidebarGroupContent className="">
            <SidebarMenu>
              {items.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <NavLink
                      to={item.url}
                      className={`group flex items-center gap-2 rounded-md  ${isCollapsed?"px-1 ":"px-4  "} py-2 transition-colors
                        ${isActive
                          ? 
                          "border-l-4 border-blue-600 bg-blue-50 text-blue-700 font-medium"
                          : 
                          "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                        }
                      `}
                    >
                      <item.icon
                        className={`h-5 w-5 flex-shrink-0 
                          ${isActive
                            ? "text-blue-600"
                            : "text-gray-400 group-hover:text-gray-600"
                          }
                        `}
                      />
                      <span className={`whitespace-nowrap ${isCollapsed&&"ms-3"} `}>{item.title}</span>

                      {item.badge !== undefined && (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )}
                    </NavLink>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
