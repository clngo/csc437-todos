import { useRef } from 'react'

function Modal({ headerLabel, isOpen, onCloseRequested, children }) {
  const dialogRef = useRef(null)

  function handleOverlayClicked(event) {
    if (dialogRef.current && !dialogRef.current.contains(event.target)) {
      onCloseRequested()
    }
  }

  if (!isOpen) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={handleOverlayClicked}
    >
      <div ref={dialogRef} className="w-full max-w-xl rounded bg-white shadow-lg">
        <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h2 className="text-lg font-semibold">{headerLabel}</h2>
          <button
            type="button"
            aria-label="Close"
            className="rounded px-2 py-1 text-slate-600 hover:bg-slate-100 active:bg-slate-200"
            onClick={onCloseRequested}
          >
            X
          </button>
        </header>
        <div className="px-4 py-4">{children}</div>
      </div>
    </div>
  )
}

export default Modal
