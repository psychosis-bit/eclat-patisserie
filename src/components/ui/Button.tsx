import { motion } from 'framer-motion';

const BASE_STYLES = `
  inline-flex items-center justify-center font-medium tracking-wider uppercase
  transition-all duration-300 ease-out
  focus:outline-none focus-visible:ring-2 focus-visible:ring-eclat-gold focus-visible:ring-offset-2 focus-visible:ring-offset-eclat-cream
  disabled:opacity-50 disabled:cursor-not-allowed
`;

const VARIANT_STYLES: Record<string, string> = {
  primary: 'text-eclat-cream bg-eclat-chocolate hover:bg-eclat-dark-chocolate border-0',
  secondary: 'text-eclat-chocolate bg-transparent border border-eclat-chocolate/30 hover:bg-eclat-chocolate/5 hover:border-eclat-chocolate',
  gold: 'text-eclat-dark-chocolate bg-eclat-gold hover:bg-eclat-soft-gold border-0',
  ghost: 'text-eclat-chocolate hover:bg-eclat-ivory border-0',
  outline: 'text-eclat-chocolate bg-transparent border border-eclat-chocolate/50 hover:border-eclat-chocolate hover:bg-eclat-chocolate/5',
};

const SIZE_STYLES: Record<string, string> = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-sm gap-2',
  xl: 'px-10 py-5 text-base gap-2.5',
};

const LOADING_SPINNER = (
  <svg
    className="animate-spin h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
  </svg>
);

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'gold' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  fullWidth?: boolean;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

function getClassNames(props: Pick<ButtonProps, 'variant' | 'size' | 'fullWidth' | 'className'>): string {
  const { variant = 'primary', size = 'md', fullWidth = false, className = '' } = props;
  
  return `${BASE_STYLES} ${VARIANT_STYLES[variant] || VARIANT_STYLES.primary} ${SIZE_STYLES[size] || SIZE_STYLES.md} ${fullWidth ? 'w-full' : ''} ${className}`;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  href,
  type = 'button',
  children,
  className = '',
  disabled,
  onClick,
}: ButtonProps) {
  const classNames = getClassNames({ variant, size, fullWidth, className });
  const isAnchor = !!href;

  if (isAnchor) {
    return (
      <motion.a
        whileTap={{ scale: 0.97 }}
        href={href!}
        className={classNames}
        aria-disabled={disabled || loading}
        onClick={onClick}
      >
        {loading && LOADING_SPINNER}
        <span>{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      type={type}
      className={classNames}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && LOADING_SPINNER}
      <span>{children}</span>
    </motion.button>
  );
}