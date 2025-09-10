import React from 'react';

export function Input({ className = '', ...props }) {
  return <input className={`h-11 w-full rounded-lg border border-gray-200 bg-white px-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200 ${className}`} {...props} />;
}

export default Input;


