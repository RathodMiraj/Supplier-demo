import { cn } from "../../lib/utils"
import * as React from "react"

function Skeleton({
  className,
  ...props
}) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    >
      <div className="h-4 w-full bg-muted rounded-full" />
    </div>
  )
}

export { Skeleton }

