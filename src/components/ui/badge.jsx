import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-[#801b1b]",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#801b1b] text-white shadow-2xs font-extrabold",
        secondary:
          "border-transparent bg-slate-100 text-slate-800 font-bold",
        outline: "text-slate-800 border-slate-200 bg-white",
        maroon: "border-red-200 bg-red-50 text-[#801b1b] font-extrabold",
        green: "border-green-200 bg-green-50 text-[#3d851e] font-extrabold",
        charcoal: "border-slate-200 bg-slate-100 text-slate-800 font-extrabold",
        amber: "border-amber-200 bg-amber-50 text-amber-800 font-extrabold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
