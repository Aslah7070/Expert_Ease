import {  LogOut } from "lucide-react";
import { Button } from "../../ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown";
import { Link } from "react-router-dom";
import SearchBar from "../../landingPage/Searchbar";
export function Header() {


  const handleLogout = async () => {

  };

  return (
    <header className="border-b border-gray-100 bg-gradient-to-r from-blue-100 to-blue-200">
      <div className="flex h-16 items-center justify-between px-4 ">
        <div className="flex items-center w-1/3 ">

        </div>

        <div className="flex items-center justify-between gap-4 bg-red-00 w-full  ">
          <div className="hidden md:flex space-x-8">
            {["Home", "About"].map((item) => (
              <Link
                key={item}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="menu-item text-lg text-foreground hover:text-primary  hover:scale-110 transition-colors duration-300 font-medium"
              >
                {item}
              </Link>
            ))}
            <SearchBar />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200"
              >

              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/employee/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-red-600 "
                onClick={handleLogout}
              >
                Log out
                <LogOut className="h-5 w-5 text-red-600 " />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
