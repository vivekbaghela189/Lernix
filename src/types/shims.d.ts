// Shims for modules without TypeScript declarations (editor compatibility)

declare module '@radix-ui/react-slot' {
  import * as React from 'react'
  // Radix Slot is a forwardRef exotic component with proper types
  export const Slot: React.ForwardRefExoticComponent<React.PropsWithChildren<any> & React.RefAttributes<HTMLElement>>
  export default Slot
}

declare module 'class-variance-authority' {
  export function cva(base?: any, options?: any): any
  export type VariantProps<T = any> = Record<string, any>
}

declare module 'react-day-picker' {
  import * as React from 'react'
  export const DayPicker: React.FC<any>
  export default DayPicker
}

declare module 'react-day-picker/dist/esm/types/props' {
  // fallback for internal types used by some imports
  export type CustomComponents = any
}
