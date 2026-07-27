import { cn } from '../../lib/utils.js'

function Label({ className, ...props }) {
  return (
    <label className={cn('text-sm font-medium text-gray-700', className)} {...props} />
  )
}

export { Label }
