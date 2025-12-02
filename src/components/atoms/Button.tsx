import React from "react";
import type { ButtonProps } from "../../types/automs";



const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  return (
    <button className="btn btn-primary" {...props}>
      {children}
    </button>
  );
};

export default Button;
