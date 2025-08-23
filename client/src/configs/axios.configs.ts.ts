import axios from "axios"
import { env } from "./env.configs"

import { store } from "../redux/store"
import { logOut } from "../redux/slices/authSlice"

const BASE_URL=env.API_URL

const axiosInstance=await axios.create({
    baseURL:BASE_URL,
     headers: {'Content-Type': 'application/json'},
     withCredentials:true
})

// Request Interceptor: Attach Access Token
axiosInstance.interceptors.request.use((config)=>{
    const state=store.getState()
    const {accessToken}=state.auth
    if(accessToken){
        config.headers.Authorization=`Bearer ${accessToken}`
    }
    return config
},
(error)=>Promise.reject(error)
)

// Response Interceptor: Handle Token Refresh
axiosInstance.interceptors.response.use((response)=>{return response},
         async(error)=>{
            const originalRequest=error.config
            if(error.response?.status===401&& !originalRequest._retry){
                originalRequest._retry=true
                try {
                     const refreshToken=await axios.post(`${BASE_URL}/api/auth/refresh-token`,{},{withCredentials:true})
                     const accessToken=refreshToken.data 
                     originalRequest.headers.Authorization=`Bearer ${accessToken}`
                     return axiosInstance(originalRequest)
                } catch (refreshError) {
                    console.log("axios",refreshError)
                    store.dispatch(logOut())
                    return Promise.reject(refreshError);
                }   
            }
             return Promise.reject(error);
         }
)


export {axiosInstance}