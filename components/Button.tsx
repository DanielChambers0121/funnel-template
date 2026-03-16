import { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', fullWidth, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-md text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none uppercase tracking-wider',
                    {
                        'bg-primary text-black hover:bg-primary-hover focus:ring-primary': variant === 'primary',
                        'border-2 border-primary text-primary hover:bg-primary/10': variant === 'outline',
                        'text-primary hover:bg-secondary': variant === 'ghost',
                        'h-10 px-4 py-2': size === 'sm',
                        'h-12 px-8 py-3': size === 'md',
                        'h-14 px-10 py-5 text-lg': size === 'lg',
                        'w-full': fullWidth,
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button };
