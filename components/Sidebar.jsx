// components/Sidebar.jsx
import Link from "next/link";
import { useRouter } from "next/router";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Sidebar() {
  const router = useRouter();
  const { isAuthenticated } = useContext(AppContext);

  const sections = [
    { name: "Panel de Propiedades", href: "/dashboard" },
    { name: "Historial y Auditoría", href: "/history" },
  ];

  return (
    <aside className="w-60 bg-secondary h-screen fixed flex flex-col p-4">
      <div className="flex items-center mb-6">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">
          X
        </div>
        <h1 className="ml-2 text-xl font-semibold text-text">KeyTrack Web</h1>
      </div>
      <p className="text-text-muted mb-4">OPERACIONES</p>
      <nav className="flex-1 space-y-2">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className={`block px-3 py-2 rounded hover:bg-primary hover:text-white ${router.pathname === s.href ? "bg-primary text-white" : "text-text"}`}
          >
            {s.name}
          </Link>
        ))}
      </nav>
        {/* Video Demo link */}
        <button
          onClick={() => {
            // open the global video modal
            // @ts-ignore
            if (window.openVideoDemo) window.openVideoDemo();
          }}
          className="block w-full text-left px-3 py-2 rounded hover:bg-primary hover:text-white text-text"
        >
          Video Demostración
        </button>
      {isAuthenticated && (
        <button
          onClick={() => {
            // simple logout (clears auth in context) – will be handled by provider
            // we just navigate to login
            router.push("/login");
          }}
          className="mt-4 px-3 py-2 bg-primary hover:bg-primary-hover text-white rounded"
        >
          Cerrar sesión
        </button>
      )}
    </aside>
  );
}
