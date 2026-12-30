import type { PropsWithChildren } from 'react'
import { ToastContainer } from 'react-toastify'

function ToastProvider({ children }: PropsWithChildren) {
  return (
    <>
      {children}
      <ToastContainer
        position="top-center"
        autoClose={4000}
        closeOnClick
        newestOnTop
        pauseOnHover
        theme="light"
      />
    </>
  )
}

export default ToastProvider
