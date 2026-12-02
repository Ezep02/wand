import { cn } from "cn"
import { IoIosSearch } from "react-icons/io"

type SearchInputProps = React.ComponentProps<"input">

const SearchInput = ({ className, ...props }: SearchInputProps) => (
  <div className={cn("relative", className)}>
    <IoIosSearch
      size={18}
      aria-hidden
      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
    />
    <input
      type="search"
      placeholder="Buscar pregunta"
      className="w-full rounded-xl bg-[#111111] py-2 pl-9 pr-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-zinc-600"
      {...props}
    />
  </div>
)

export default SearchInput
