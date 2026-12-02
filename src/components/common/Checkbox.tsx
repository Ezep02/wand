import { FaCheck } from "react-icons/fa6";

interface CheckboxProps {
  checked: boolean
  onChange: () => void
  disabled?: boolean
}

const Checkbox = ({ checked, onChange, disabled }: CheckboxProps) => {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={`
        size-5 shrink-0 rounded-md border flex items-center justify-center
        transition-all duration-200
        ${disabled
          ? "opacity-40 cursor-not-allowed"
          : "cursor-pointer hover:border-zinc-500"
        }
        ${checked
          ? "bg-zinc-900 border-zinc-900 dark:bg-zinc-100 dark:border-zinc-100"
          : "bg-transparent border-zinc-300 dark:border-zinc-700"
        }
      `}
    >
      <FaCheck
        size={13}
        strokeWidth={3}
        className={`
          transition-all duration-200
          ${checked
            ? "opacity-100 scale-100 text-white dark:text-zinc-900"
            : "opacity-0 scale-50"
          }
        `}
      />
    </button>
  )
}

export default Checkbox

