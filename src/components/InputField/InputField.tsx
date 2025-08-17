import React, { useState } from 'react';
import classNames from 'classnames';

export interface InputFieldProps {
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password' | 'email';
  loading?: boolean;
  clearable?: boolean;
  onClear?: () => void;
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  defaultValue,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  loading = false,
  clearable = false,
  onClear,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const sizeClasses = {
    sm: 'text-sm py-2 px-3',
    md: 'text-base py-3 px-4',
    lg: 'text-lg py-4 px-5',
  };

  const variantClasses = {
    filled: 'bg-gray-100 dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-gray-700',
    outlined: 'bg-transparent border-gray-300 dark:border-gray-600 focus:border-blue-500',
    ghost: 'bg-transparent border-transparent focus:border-gray-300 dark:focus:border-gray-600',
  };

  const inputClasses = classNames(
    'w-full rounded-lg border-2 transition-all duration-200 outline-none',
    sizeClasses[size],
    variantClasses[variant],
    {
      'border-red-500 focus:border-red-500': invalid || errorMessage,
      'opacity-50 cursor-not-allowed': disabled,
      'pr-12': clearable || type === 'password' || loading,
      'dark:text-white': true,
    }
  );

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    }
  };

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={inputClasses}
          aria-invalid={invalid || !!errorMessage}
          aria-describedby={helperText || errorMessage ? 'input-help' : undefined}
        />
        
        {/* Right side icons */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-2">
          {loading && (
            <span style={{ display: 'inline-block' }}>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400"></div>
            </span>
          )}
          
          {clearable && (value || defaultValue) && !loading && (
            <button
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              type="button"
            >
              <span style={{ display: 'inline-block', fontSize: '16px' }}>×</span>
            </button>
          )}
          
          {type === 'password' && !loading && (
            <button
              onClick={handleTogglePassword}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              type="button"
            >
              <span style={{ display: 'inline-block', fontSize: '16px' }}>
                {showPassword ? '🙈' : '👁️'}
              </span>
            </button>
          )}
        </div>
      </div>
      
      {/* Help text or error message */}
      {(helperText || errorMessage) && (
        <p
          id="input-help"
          className={classNames('text-sm', {
            'text-red-500': errorMessage || invalid,
            'text-gray-600 dark:text-gray-400': !errorMessage && !invalid,
          })}
        >
          {errorMessage || helperText}
        </p>
      )}
    </div>
  );
};
