import React from "react";

const Card: React.FC<React.PropsWithChildren> = ({ children }) => {
  return <div className="card p-3 mb-3">{children}</div>;
};

export default Card;
