import { createSlice } from "@reduxjs/toolkit";

interface User {
  email: string;
  role: string;
  password:string
}
export interface AuthState {
  user: User | null;
  accessToken:string|null
  isAuthenticated: boolean;
  loading: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken:null,
  isAuthenticated: false,
  loading: false,
};
export const authSlice=createSlice({
        name:"auth",
        initialState,
        reducers:{
            setUser:(state,action)=>{
                state.user=action.payload.user
                state.accessToken=action.payload.accessToken
                state.isAuthenticated=!!action.payload

            },
            logOut:(state)=>{
                state.user=null
                state.isAuthenticated=false
            }
        }
})

export const {setUser,logOut}=authSlice.actions
export default authSlice.reducer