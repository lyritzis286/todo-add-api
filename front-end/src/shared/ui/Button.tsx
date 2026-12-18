import type { ButtonProps } from '../types';

const Button = ({
  type = 'button',
  onClick,
  disabled = false,
  label,
  addClasses = '',
}: ButtonProps) => {
  return (
    <>
      <button
        type={type}
        className={
          `px-4 py-2 bg-cf-dark-gray 
        text-white rounded cursor-pointer 
        opacity-90 hover:opacity-100 disabled:cursor-not-allowed ` + addClasses
        }
        onClick={onClick}
        disabled={disabled}
      >
        {label}
      </button>
    </>
  );
};
export default Button;
