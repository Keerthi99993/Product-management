import React from 'react';
import * as Dropdown from '@radix-ui/react-dropdown-menu';

export function DropdownMenu({ children }) {
  return <Dropdown.Root>{children}</Dropdown.Root>;
}

export function DropdownMenuTrigger({ asChild, children, ...props }) {
  return (
    <Dropdown.Trigger asChild={asChild} {...props}>
      {children}
    </Dropdown.Trigger>
  );
}

export function DropdownMenuContent({ children, className = '', ...props }) {
  return (
    <Dropdown.Portal>
      <Dropdown.Content
        className={`min-w-[180px] rounded-xl border border-gray-200 bg-white p-1 shadow-xl ${className}`}
        sideOffset={8}
        align="end"
        {...props}
      >
        {children}
      </Dropdown.Content>
    </Dropdown.Portal>
  );
}

export function DropdownMenuItem({ children, className = '', ...props }) {
  return (
    <Dropdown.Item
      className={`flex cursor-pointer select-none items-center rounded-md px-3 py-2 text-sm outline-none hover:bg-gray-50 focus:bg-gray-100 ${className}`}
      {...props}
    >
      {children}
    </Dropdown.Item>
  );
}

export function DropdownMenuSeparator() {
  return <div className="my-1 h-px bg-gray-200" />;
}

export default DropdownMenu;


