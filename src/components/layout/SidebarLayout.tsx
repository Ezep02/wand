import { ReactNode, useState } from "react"
import { cn } from "cn"
import SearchInput from "@/components/common/SearchInput"
import { VscLayoutSidebarRightOff, VscLayoutSidebarLeftOff } from "react-icons/vsc";

type Props = {
  title?: string
  searchPlaceholder?: string
  onSearch?: (value: string) => void
  defaultOpen?: boolean
  children: ReactNode
  className?: string
}

const SidebarLayout = ({
  title,
  searchPlaceholder,
  onSearch,
  defaultOpen = false,
  children,
  className
}: Props) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <aside
      className={cn(
        "flex h-screen shrink-0 flex-col overflow-hidden transition-[width] duration-200",
        isOpen ? "w-md border-r border-gray-200/4" : "w-12",
        className
      )}
    >
      <div className="flex w-full shrink-0 justify-end pt-10">
        <button
          onClick={() => setIsOpen(prev => !prev)}
          aria-label={isOpen ? "Plegar barra lateral" : "Desplegar barra lateral"}
          className="flex w-12 cursor-pointer justify-center text-zinc-400 hover:text-zinc-700"
        >
          {isOpen
            ? <VscLayoutSidebarLeftOff size={20} />
            : <VscLayoutSidebarRightOff size={20} />
          }
        </button>
      </div>

      <div
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn(
          "flex min-h-0 w-md flex-1 shrink-0 flex-col gap-4 px-6 py-4 transition-opacity duration-200",
          isOpen ? "opacity-100" : "opacity-0"
        )}
      >
        {searchPlaceholder && (
          <SearchInput
            placeholder={searchPlaceholder}
            onChange={(e) => onSearch?.(e.target.value)}
          />
        )}

        {title && (
          <h2 className="text-sm text-gray-50">
            {title}
          </h2>
        )}

        {children}
      </div>
    </aside>
  )
}

export default SidebarLayout

