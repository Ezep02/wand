import { useState, type ReactNode } from "react"
import Checkbox from "@/components/common/Checkbox"

export interface Column<T> {
  key: string
  header: ReactNode
  cell: (row: T) => ReactNode
  width?: string
  align?: "left" | "center" | "right"
  nowrap?: boolean
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  getRowId: (row: T) => string
  selectable?: boolean
  onSelectionChange?: (ids: string[]) => void
  isLoading?: boolean
  emptyMessage?: ReactNode
}

const ALIGN = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const

function DataTable<T>({
  data,
  columns,
  getRowId,
  selectable = false,
  onSelectionChange,
  isLoading = false,
  emptyMessage = "No hay datos para mostrar.",
}: DataTableProps<T>) {
  const [selected, setSelected] = useState<string[]>([])

  const updateSelected = (ids: string[]) => {
    setSelected(ids)
    onSelectionChange?.(ids)
  }

  const allSelected = data.length > 0 && selected.length === data.length

  const toggleRow = (id: string) =>
    updateSelected(
      selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]
    )

  const toggleAll = () =>
    updateSelected(allSelected ? [] : data.map(getRowId))

  const totalCols = columns.length + (selectable ? 1 : 0)

  return (
    <div className="w-full overflow-x-auto overflow-y-auto">
      <table className="w-full table-fixed text-sm text-left">
        <colgroup>
          {selectable && <col className="w-12" />}
          {columns.map((col) => (
            <col key={col.key} className={col.width} />
          ))}
        </colgroup>

        <thead>
          <tr>
            {selectable && (
              <th className="px-5 py-4">
                <Checkbox checked={allSelected} onChange={toggleAll} />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-5 py-4 font-medium text-zinc-500 ${ALIGN[col.align ?? "left"]
                  } ${col.nowrap ? "whitespace-nowrap" : ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={totalCols} className="py-12 text-center text-zinc-500">
                Cargando...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={totalCols} className="py-12 text-center text-zinc-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row) => {
              const id = getRowId(row)
              return (
                <tr
                  key={id}
                  className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  {selectable && (
                    <td className="px-5 py-4">
                      <Checkbox
                        checked={selected.includes(id)}
                        onChange={() => toggleRow(id)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-5 py-4 ${ALIGN[col.align ?? "left"]} ${col.nowrap ? "whitespace-nowrap" : ""
                        }`}
                    >
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
