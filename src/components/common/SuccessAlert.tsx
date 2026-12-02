import React, { useEffect } from 'react'
import { FaCircleCheck } from 'react-icons/fa6'

type SuccessAlertProps = {
  message: string
  show: boolean
  onClose?: () => void
}

const SuccessAlert: React.FC<SuccessAlertProps> = ({ message, show, onClose }) => {
  useEffect(() => {
    if (show && onClose) {
      const timer = setTimeout(onClose, 3000)
      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  return (
    <div
      role="status"
      aria-hidden={!show}
      className={`fixed sm:min-w-auto min-w-sm top-16 left-1/2 -translate-x-1/2 bg-gray-50 backdrop-blur-3xl text-gray-500 border px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 z-50
        transition duration-400 ease-out
        ${show ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0 pointer-events-none'}`}
    >
      <div className="flex gap-1.5 items-center">
        <FaCircleCheck size={20} className="text-zinc-900" />
        <span className="text-sm font-medium text-zinc-700">{message}</span>
      </div>
    </div>
  )
}

export default SuccessAlert
