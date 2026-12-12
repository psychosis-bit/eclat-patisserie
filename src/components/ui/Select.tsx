import { forwardRef, type SelectHTMLAttributes } from 'react';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, options, placeholder, className = '', id, defaultValue, value, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const isControlled = value !== undefined;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-eclat-chocolate mb-2"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          defaultValue={isControlled ? undefined : (defaultValue ?? (placeholder ? '' : undefined))}
          value={isControlled ? value : undefined}
          className={`
            w-full px-5 py-4 text-base bg-eclat-cream border rounded-lg appearance-none
            bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%233D2B1F' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")]
            bg-[right_1rem_center] bg-no-repeat pr-12
            placeholder:text-eclat-chocolate/40
            transition-all duration-300 ease-out
            ${error
              ? 'border-eclat-chocolate/50 focus:border:border-eclat-chocolate focus:ring-1 focus:ring-eclat-chocolate'
              : 'border-eclat-ivory focus:border-eclat-gold focus:ring-1 focus:ring-eclat-gold'
            }
            ${className}
          `}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={`${selectId}-error`} className="mt-1.5 text-sm text-eclat-chocolate" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={`${selectId}-hint`} className="mt-1.5 text-sm text-eclat-chocolate/50">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';