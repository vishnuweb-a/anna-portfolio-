import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
const buttonVariants = cva('inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50', { variants: { variant: { default:'bg-primary text-primary-foreground hover:bg-primary/85', outline:'border border-current hover:bg-white/10', ghost:'hover:bg-white/10' }, size:{default:'px-5 py-3',sm:'px-3 py-2',lg:'px-7 py-4'} }, defaultVariants:{variant:'default',size:'default'} })
export function Button({className, variant, size, asChild=false, ...props}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & {asChild?:boolean}) {const Comp=asChild?Slot:'button';return <Comp data-slot="button" className={cn(buttonVariants({variant,size,className}))} {...props}/>}
