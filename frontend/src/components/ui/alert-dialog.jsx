import React from 'react';

export function AlertDialog({ open, onOpenChange, children }) {
  return open ? <div role="dialog">{children}</div> : null;
}

export function AlertDialogContent({ children, ...props }) {
  return <div {...props}>{children}</div>;
}

export function AlertDialogHeader({ children, ...props }) {
  return <div {...props}>{children}</div>;
}

export function AlertDialogTitle({ children, ...props }) {
  return <h3 {...props}>{children}</h3>;
}

export function AlertDialogDescription({ children, ...props }) {
  return <p {...props}>{children}</p>;
}

export function AlertDialogFooter({ children, ...props }) {
  return <div {...props}>{children}</div>;
}

export function AlertDialogCancel({ children, ...props }) {
  return <button type="button" {...props}>{children}</button>;
}

export function AlertDialogAction({ children, ...props }) {
  return <button type="button" {...props}>{children}</button>;
}

export default AlertDialog;


