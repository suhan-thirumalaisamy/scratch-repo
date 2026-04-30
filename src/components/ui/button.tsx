import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  className,
  variant = 'default',
  size = 'md',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'font-medium rounded-md transition-colors',
        variant === 'default' &&
          'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400',
        variant === 'outline' &&
          'border border-gray-300 hover:bg-gray-50 disabled:opacity-50',
        variant === 'destructive' &&
          'bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-400',
        size === 'sm' && 'px-3 py-1 text-sm',
        size === 'md' && 'px-4 py-2',
        size === 'lg' && 'px-6 py-3 text-lg',
        className
      )}
      {...props}
    />
  );
}
