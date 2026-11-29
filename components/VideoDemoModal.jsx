// components/VideoDemoModal.jsx
import { useState, useEffect } from "react";

export default function VideoDemoModal() {
  const [open, setOpen] = useState(false);

  // expose a global helper so other components can open the modal
  useEffect(() => {
    // @ts-ignore – we attach to window for simplicity
    window.openVideoDemo = () => setOpen(true);
    return () => {
      // clean up on unmount
      // @ts-ignore
      delete window.openVideoDemo;
    };
  }, []);

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-md shadow-md hover:bg-primary-hover"
        aria-label="Ver Video Demo"
      >
        {/* Simple play icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-6.518-3.759A1 1 0 007 8.211v7.578a1 1 0 001.234.97l6.518-1.617a1 1 0 00.748-.97v-3.144a1 1 0 00-.748-.97z" />
        </svg>
        <span className="font-medium">Ver Video Demo</span>
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-md w-full max-w-3xl mx-4 p-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold text-text">
                Demostración del Proyecto - KeyTrack Web
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="text-text-muted hover:text-text"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src="https://www.youtube.com/embed/qF-8vMPE20c"
                title="Video Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
