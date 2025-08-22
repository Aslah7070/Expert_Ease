import { Dropdown, DropdownDivider, DropdownItem } from "flowbite-react";
import type { ReactNode } from "react";

type DropdownProps = {
  label: ReactNode;
  items: { name?: string; onClick?: () => void; divider?: boolean }[];
};

export function CustomDropdown({ label, items }: DropdownProps) {
  return (
    <Dropdown label={label} arrowIcon={false}>
      {items.map((item, index) =>
        item.divider ? (
          <DropdownDivider key={index} />
        ) : (
          <DropdownItem key={index} onClick={item.onClick}>
            {item.name}
          </DropdownItem>
        )
      )}
    </Dropdown>
  );
}
