import type { TooltipProps } from "@mui/material/Tooltip";

export interface IToolTips{
    longText:string,
    element:React.ReactElement;
    position:TooltipProps['placement'];
    bgColor:string;
    textColor:string
}