import { cn } from '../../lib/utils.js'

function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
