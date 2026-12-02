import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useState } from "react"
import { GoPlus } from "react-icons/go"
import useNewProject from "../hooks/useNewProject"
import { RiLoader2Line } from "react-icons/ri";

const CreateProjectDialog = () => {

  const [open, setIsOpen] = useState<boolean>(false)

  const onOpen = () => setIsOpen(true)
  const onClose = () => setIsOpen(false)

  const { createNewProject, loading } = useNewProject()

  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogTrigger>
        <Button
          className="rounded-full cursor-pointer"
          variant="secondary"
          size="lg"
          onClick={onOpen}
        >
          <GoPlus />
          Nuevo proyecto
        </Button>
      </DialogTrigger>


      <DialogContent showCloseButton={false} className="max-w-sm lg:max-w-xl rounded-4xl sm:rounded-4xl flex flex-col p-0 gap-0 overflow-hidden bg-[#0D0D0D]">

        <div className="flex flex-col shrink-0 px-6 pt-6 pb-4 gap-1">
          <DialogTitle className="font-semibold text-lg text-zinc-100">
            Crear nuevo proyecto
          </DialogTitle>

          <DialogDescription className="text-sm text-zinc-400">
            ¡Dale vida a una nueva idea! Crea un proyecto para organizar tu trabajo y tener todo lo que necesitas en un solo lugar.
          </DialogDescription>
        </div>

        <DialogFooter className="flex flex-col-reverse sm:flex-col-reverse lg:flex-row gap-2 px-6 pb-6 pt-2 sm:space-x-0">

          <Button className="w-full lg:flex-1 rounded-xl cursor-pointer" onClick={onClose}>
            Cancelar
          </Button>

          <Button
            variant={"secondary"}
            className="w-full lg:flex-1 cursor-pointer rounded-xl"
            disabled={loading}
            onClick={createNewProject}
          >
            {loading ? <RiLoader2Line size={16} className="animate-spin mr-1" /> : null}
            Crear proyecto
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default CreateProjectDialog
