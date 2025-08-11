import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ children, className, ...props }: ButtonProps) {
  return (
    <button
      className={`p-4 rounded-full bg-emerald-900 text-white cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
