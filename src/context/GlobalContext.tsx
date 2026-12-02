import { createContext, useContext, ReactNode, useState } from "react"

interface GlobalContextType {
  successIsOpen: boolean
  setSuccessIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  successMsg: string
  setSuccesMsg: React.Dispatch<React.SetStateAction<string>>
  showSuccessAlert: (msg: string) => void
  errorIsOpen: boolean
  setErrorIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  errorMsg: string
  setErrorMsg: React.Dispatch<React.SetStateAction<string>>
  showErrorAlert: (msg: string) => void
}

const GlobalContext = createContext<GlobalContextType | null>(null)

export const GlobalProvider = ({ children }: { children: ReactNode }) => {

  // Success alert
  const [successIsOpen, setSuccessIsOpen] = useState<boolean>(false)
  const [errorIsOpen, setErrorIsOpen] = useState<boolean>(false)

  // Error alert
  const [successMsg, setSuccesMsg] = useState<string>("")
  const [errorMsg, setErrorMsg] = useState<string>("")


  const showSuccessAlert = (msg: string) => {
    setSuccesMsg(msg)
    setSuccessIsOpen(true)
  }

  const showErrorAlert = (msg: string) => {
    setErrorMsg(msg)
    setErrorIsOpen(true)
  }

  return (
    <GlobalContext.Provider value={{
      successIsOpen,
      setSuccessIsOpen,
      successMsg,
      setSuccesMsg,
      showSuccessAlert,
      errorIsOpen,
      setErrorIsOpen,
      errorMsg,
      setErrorMsg,
      showErrorAlert
    }}>
      {children}
    </GlobalContext.Provider>
  )
}

export const useGlobal = () => {
  const context = useContext(GlobalContext)
  if (!context) throw new Error("useGlobal debe usarse dentro de GlobalProvider")
  return context
}
