import type React from "react";

interface buttonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset" | undefined;
}
const Button = ({ type = "submit", children }: buttonProps) => {
  return (
    <button
      className="w-full max-w-2xl bg-blue-400 text-white p-2 rounded-md"
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
