import React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';

export function Select({ value, onValueChange, children }) {
  return (
    <SelectPrimitive.Root value={value} onValueChange={onValueChange}>
      {children}
    </SelectPrimitive.Root>
  );
}

export function SelectTrigger({ children, className = '', ...props }) {
  return (
    <SelectPrimitive.Trigger
      className={`radix-select-trigger inline-flex h-11 w-full items-center justify-between rounded-lg px-3 border bg-white shadow-sm hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-200 data-[state=open]:ring-2 ${className}`}
      {...props}
    >
      <span className="flex-1 text-left truncate">{children}</span>
      <SelectPrimitive.Icon>
        <ChevronDown className="w-4 h-4 opacity-70" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectValue(props) {
  return <SelectPrimitive.Value {...props} />;
}

export function SelectContent({ children, className = '', ...props }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        className={`z-50 min-w-[12rem] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl ${className}`}
        position="popper"
        sideOffset={6}
        {...props}
      >
        <SelectPrimitive.Viewport className="p-1">
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ children, className = '', ...props }) {
  return (
    <SelectPrimitive.Item
      className={`relative flex w-full cursor-pointer select-none items-center rounded-md pl-8 pr-3 py-2 text-sm outline-none hover:bg-gray-50 focus:bg-gray-100 ${className}`}
      {...props}
    >
      <SelectPrimitive.ItemIndicator className="absolute left-2">
        <Check className="w-4 h-4 text-blue-600" />
      </SelectPrimitive.ItemIndicator>
      <SelectPrimitive.ItemText className="flex-1 truncate">{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

export default Select;


