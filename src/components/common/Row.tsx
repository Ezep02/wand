import type { ReactNode } from "react"

type RowProps = {
  icon: ReactNode
  label: string
  children: ReactNode
  className?: string
}

const Row = ({ icon, label, children, className }: RowProps) => {
  return (
    <div className={`grid grid-cols-[160px_1fr] items-start gap-4 ${className || ""}`}>
      <div className="flex items-center gap-2 text-zinc-500">
        {icon}
        <span className="text-sm">{label}</span>
      </div>

      <div className="min-w-0">
        {children}
      </div>
    </div>
  )
}

export default Row
