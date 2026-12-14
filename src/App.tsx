
import { BrowserRouter, Routes, Route, NavLink, Navigate, Link } from 'react-router-dom'
import { PasswordChecker } from './components/PasswordChecker'
import About from './pages/About'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between font-sans selection:bg-[#00a8ff]/30">

        {/* HEADER */}
        <header className="border-b border-zinc-900/50 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

            <Link to="/" className="flex items-center gap-2 hover:opacity-90">
              <img
                src={`${import.meta.env.BASE_URL}logotipo.png`}
                alt="Vpass"
                className="w-9 h-9 object-contain"
              />
              <span className="text-[#00a8ff] text-2xl font-bold tracking-tight">
                Vpass
              </span>
            </Link>

            <nav className="flex items-center gap-8 text-sm font-medium">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive
                    ? "text-white border-b-2 border-[#00a8ff] pb-1 font-semibold"
                    : "text-zinc-400 hover:text-white transition-colors"
                }
              >
                Check
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "text-white border-b-2 border-[#00a8ff] pb-1 font-semibold"
                    : "text-zinc-400 hover:text-white transition-colors"
                }
              >
                About
              </NavLink>
            </nav>

            <div className="w-[100px] hidden md:block"></div>
          </div>
        </header>

        {/* ROTAS */}
        <Routes>
          <Route
            path="/"
            element={
              <main className="flex-1 flex items-center justify-center py-12 md:py-20">
                <PasswordChecker />
              </main>
            }
          />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* FOOTER */}
        <footer className="border-t border-zinc-900 bg-[#020202] py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-zinc-500">
            <div className="flex flex-col gap-1 text-center md:text-left">
              <span className="text-zinc-400 font-semibold text-lg">Vpass</span>
              <span>
                © 2026 Cauã Brasil. Built for academic and security purposes.
                Secured with clinical precision.
              </span>
            </div>

            <div className="flex flex-wrap gap-4 justify-center md:justify-end text-zinc-400">
              <a href="https://github.com/CauaFB-037" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/cau%C3%A3-fontele-brasil-b4a87530b/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </footer>

      </div>
    </BrowserRouter>
  )
}
