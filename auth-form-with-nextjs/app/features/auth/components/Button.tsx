import  { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  colorClass:string;
  type:"button"  |  "submit" | "reset" ;
  onClick?: ()=>void;
}

const Button:React.FC<ButtonProps> = ({ children, colorClass, type, onClick }) => {
  const baseClasses =
    "text-white font-bold py-2 px-4 rounded focus:outline-none";
  return (
    <button
      type={type}
      className={`${baseClasses} ${colorClass}`}
      onClick={onClick}
    >
     {children}
    </button>
  );
};

export default Button;
