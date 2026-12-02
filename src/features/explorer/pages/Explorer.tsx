import NotesTable from "../components/notes/NotesTable"

const Explorer = () => {
  return (
    <div className="flex flex-col gap-3 ">

      <section className="p-5 min-h-[30vh] flex items-center">
        <header>
          <h1 className="text-zinc-900 text-2xl font-medium">Tu biblioteca</h1>
          <p className="text-zinc-500 font-medium text-sm">
            Todas tus notas, proyectos e ideas reunidos en un solo lugar.
          </p>
        </header>
      </section>

      <NotesTable />

    </div>
  )
}

export default Explorer
