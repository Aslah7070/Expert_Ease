import type { NavigateFunction } from "react-router-dom";
import type { AppDispatch } from "../redux/store";
import { AuthService } from "../services/auth.service";
import { logOut, setUser } from "../redux/slices/authSlice";
import type { ISignUp } from "../types/types";

export class AuthController {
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
          DEV: "/expert",
        };
console.log("hello",role)
        const route = roleRoutes[role as keyof typeof roleRoutes];
        console.log("hello",route)
        navigate(route);
      }
    } catch (error) {
      console.log(error)
      throw error
    }
  }
  static async userSignUp(signupData:ISignUp,dispatch: AppDispatch,navigate: NavigateFunction){
       const response=await AuthService.signUp(signupData)
  
       if(response.success){
         const { accessToken,user} = response;
        
        dispatch(setUser({accessToken,user}))
        navigate("/user")

       }
  }

  static async logout(dispatch: AppDispatch,navigate: NavigateFunction){
    const response=await AuthService.logOut()
    if(response.success){
 
        
        dispatch(logOut())
        navigate("/")

       }
  }
}
