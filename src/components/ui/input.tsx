import * as React from 'react'
import { cn } from '@/lib/utils'
export function Input({className,...props}:React.ComponentProps<'input'>){return <input data-slot="input" className={cn('w-full border border-current/25 bg-transparent px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-primary',className)} {...props}/>}
