export  interface ISignUp{
    name:string
    email:string
    password:string
    phone:string
}

export interface DecodedToken {
  id: string;
  name: string;
  role: string;
}