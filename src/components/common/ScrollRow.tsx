import { useCallback, useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"

const ArrowButton = ({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next"
  disabled: boolean
  onClick: () => void
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={direction === "prev" ? "Anterior" : "Siguiente"}
    className="hidden h-6 w-6 cursor-pointer place-items-center rounded-lg bg-black/4 text-zinc-700 transition-colors hover:bg-black/8 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-black/4 md:grid"
  >
    {
      direction === "prev" ? <IoIosArrowBack /> : <IoIosArrowForward />
    }
  </button>
)

const ScrollRow = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCanPrev(el.scrollLeft > 0)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    el.addEventListener("scroll", update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(el)

    return () => {
      el.removeEventListener("scroll", update)
      observer.disconnect()
    }
  }, [update])

  useEffect(update, [children, update])

  const scroll = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-end gap-1">
        <ArrowButton direction="prev" disabled={!canPrev} onClick={() => scroll(-1)} />
        <ArrowButton direction="next" disabled={!canNext} onClick={() => scroll(1)} />
      </div>

      <div
        ref={ref}
        className="flex items-end gap-x-5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  )
}

export default ScrollRow
