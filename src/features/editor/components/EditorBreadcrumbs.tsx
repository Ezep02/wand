import { Link } from "react-router"
import { IoIosArrowForward } from "react-icons/io"
import { cn } from "@/lib/utils"

type Crumb = { label: string; to?: string }

type BreadcrumbsProps = {
  items: Crumb[]
  className?: string
}

const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center gap-2 text-sm text-muted-foreground">
        {items.map((item, i) => {
          const isLast = i === items.length - 1

          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    isLast &&
                    "text-zinc-900 font-medium"
                  )}
                >
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              )}

              {!isLast && <IoIosArrowForward size={14} aria-hidden />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
