import type { TooltipProps } from "@mui/material/Tooltip";
import type { FormikProps } from "formik";
import type { ISignUp } from "../../types/types";

interface FormikValues extends ISignUp {
  confirmPassword: string;
}

export interface IToolTips{
    longText:string,
    element:React.ReactElement;
    position:TooltipProps['placement'];
    bgColor:string;
    textColor:string
}

export interface ICardFillers{
    name:string
    role:string
    image:string
    bio:string
    roleShort:string
}

export interface PasswordInputProps{
    label:string
    id:string
    name:keyof FormikValues; 
    formik:FormikProps<FormikValues>;
}