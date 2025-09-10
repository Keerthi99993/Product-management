import React from 'react';

export function Label({ children, className = '', ...props }) {
  return (
    <label className={`block text-lg font-medium text-gray-900 mb-2 ${className}`} {...props}>
      {children}
    </label>
  );
}

export default Label;


