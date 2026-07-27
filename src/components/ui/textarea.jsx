import { cn } from '../../lib/utils.js'

function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
