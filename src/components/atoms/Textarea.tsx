import React from "react";
import type { TextareaProps } from "../../types/automs";



const Textarea: React.FC<TextareaProps> = ({ label, error, ...props }) => {
  return (
    <div className="mb-3">
      {label && <label className="form-label">{label}</label>}
      <textarea
        className={`form-control ${error ? "is-invalid" : ""}`}
        {...props}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
};

export default Textarea;
