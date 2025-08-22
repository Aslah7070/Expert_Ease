import type { NavigateFunction } from "react-router-dom";

export const getMenuItems = (navigate: NavigateFunction) => [
  {
    name: "Dashboard",
    onClick: () => navigate("/dashboard"),
  },
  {
    name: "Settings",
    onClick: () => navigate("/settings"),
  },
  {
    name: "Earnings",
    onClick: () => navigate("/earnings"),
  },
  { divider: true },
  {
    name: "Separated link",
    onClick: () => console.log("Separated link clicked"),
  },
];
