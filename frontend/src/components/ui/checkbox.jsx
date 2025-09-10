import React from 'react';

export function Checkbox({ checked, onCheckedChange, className = '', ...props }) {
  return (
    <input
      type="checkbox"
      checked={!!checked}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      className={`h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-200 align-middle ${className}`}
      {...props}
    />
  );
}

export default Checkbox;


