import * as React from "react";

import { Drawer, DrawerContent, DrawerTrigger } from "../ui/drawer";

type DrawerProps = {
  label: React.ReactNode;
  children?: React.ReactNode;
};
export function DrawerDemo({ label, children }: DrawerProps) {
  return (
    <Drawer>
      <DrawerTrigger asChild>{label}</DrawerTrigger>

      <DrawerContent>
        <div className="mx-auto w-full  ">{children}</div>
      </DrawerContent>
    </Drawer>
  );
}
