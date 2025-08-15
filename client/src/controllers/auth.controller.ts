import type { NavigateFunction } from "react-router-dom";
import type { AppDispatch } from "../redux/store";
import { AuthService } from "../services/auth.service";
import { setUser } from "../redux/slices/authSlice";

export class AuthCotroller {
  static async login(
    email: string,
    password: string,
    userType: string,
    dispatch: AppDispatch,
    navigate: NavigateFunction
  ) {
    try {
      const response = await AuthService.login(email, password, userType);
      if (response.success) {
      
        const { accessToken,user} = response;
        const {role}=user
        
        dispatch(setUser({accessToken,user}));

        const roleRoutes = {
          ADMIN: "/admin",
          CLIENT: "/user",
          EXPERTS: "/expert",
        };

        const route = roleRoutes[role as keyof typeof roleRoutes];
        navigate(route);
      }
    } catch (error) {
      console.log(error)
      throw error
    }
  }
}
