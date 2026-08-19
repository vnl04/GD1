'use client'
import * as React from 'react'
import { Menu } from '@base-ui/react/menu'
import { cn } from '@/lib/utils'

const DropdownMenu = Menu.Root

function DropdownMenuTrigger({
  asChild,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Menu.Trigger> & { asChild?: boolean }) {
  if (asChild && React.isValidElement(children)) {
    // pass through - just render trigger around the child
    return <Menu.Trigger {...props}>{children}</Menu.Trigger>
  }
  return <Menu.Trigger className={className} {...props}>{children}</Menu.Trigger>
}

function DropdownMenuContent({
  className,
  sideOffset = 4,
  align = 'end',
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Menu.Popup> & {
  sideOffset?: number
  align?: 'start' | 'end' | 'center'
}) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        side="bottom"
        alignment={align}
        sideOffset={sideOffset}
      >
        <Menu.Popup
          className={cn(
            'z-50 min-w-[8rem] overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md',
            'origin-[var(--transform-origin)] transition-[transform,scale,opacity]',
            'data-[starting-style]:opacity-0 data-[starting-style]:scale-95',
            'data-[ending-style]:opacity-0 data-[ending-style]:scale-95',
            className
          )}
          {...props}
        >
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  )
}

function DropdownMenuItem({
  className,
  children,
  onClick,
  asChild,
  ...props
}: React.ComponentPropsWithoutRef<typeof Menu.Item> & { asChild?: boolean }) {
  const itemClass = cn(
    'relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors',
    'hover:bg-accent hover:text-accent-foreground',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    className
  )

  if (asChild && React.isValidElement(children)) {
    return (
      <Menu.Item className={itemClass} onClick={onClick} {...props}>
        {React.cloneElement(children as React.ReactElement<React.HTMLAttributes<HTMLElement>>, {
          className: cn(itemClass, (children.props as React.HTMLAttributes<HTMLElement>).className),
          onClick,
        })}
      </Menu.Item>
    )
  }

  return (
    <Menu.Item
      className={itemClass}
      onClick={onClick}
      {...props}
    >
      {children}
    </Menu.Item>
  )
}

function DropdownMenuSeparator({ className, ...props }: React.ComponentPropsWithoutRef<typeof Menu.Separator>) {
  return (
    <Menu.Separator
      className={cn('-mx-1 my-1 h-px bg-border', className)}
      {...props}
    />
  )
}

function DropdownMenuLabel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('px-2 py-1.5 text-xs font-semibold text-muted-foreground', className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
}
