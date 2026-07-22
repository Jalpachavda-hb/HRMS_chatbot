import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#801b1b] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#801b1b] text-white shadow-sm hover:bg-[#6b1616] shadow-red-950/10 font-bold",
        maroon:
          "bg-gradient-to-r from-[#801b1b] to-[#9e2222] text-white shadow-md hover:from-[#6b1616] hover:to-[#801b1b] shadow-red-950/20 font-bold",
        green:
          "bg-[#55b32b] text-white shadow-sm hover:bg-[#479923] font-bold",
        outline:
          "border border-slate-200 bg-white text-slate-800 shadow-2xs hover:bg-slate-50 hover:text-slate-900 hover:border-[#801b1b]/40",
        secondary:
          "bg-slate-100 text-slate-900 hover:bg-slate-200",
        ghost: "hover:bg-red-50 text-slate-700 hover:text-[#801b1b]",
        link: "text-[#801b1b] underline-offset-4 hover:underline font-bold",
        softMaroon: "bg-red-50 text-[#801b1b] hover:bg-red-100 border border-red-100 font-bold",
        softGreen: "bg-green-50 text-[#3d851e] hover:bg-green-100 border border-green-100 font-bold",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-10 w-10 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
