import * as React from "react";

import { Drawer, DrawerContent, DrawerTrigger } from "../ui/drawer";

type DrawerProps = {
  label: React.ReactNode;
  children?: React.ReactNode;
    open?: boolean;
  onOpenChange?: (open: boolean) => void;
};
export function DrawerDemo({ label, children,onOpenChange ,open }: DrawerProps) {
  return (
    <Drawer  open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>{label}</DrawerTrigger>

  <DrawerContent className="fixed bottom-0 left-0 w-full h-6/6  rounded-t-lg  bg-black shadow-lg">
        <div className="mx-auto w-full  ">{children}</div>
      </DrawerContent>
    </Drawer>
  );
}
