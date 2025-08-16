import type { TooltipProps } from "@mui/material/Tooltip";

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