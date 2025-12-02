export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

  export interface FormValues {
    title: string;
    description: string;
}
  
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}
