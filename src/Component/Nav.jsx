import {Link} from 'react-router-dom'
import { useState } from 'react';
function Nav () {
const [isOpen, setIsOpen] = useState(false);

    return(
        <>
 
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
        
        <h1 className="text-2xl font-bold text-white">
          Praise.dev<span className="text-cyan-400">.</span>
        </h1>

        {/* Hamburger button (visible below md) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Desktop menu (visible from md and up) */}
        <ul className="hidden md:flex items-center gap-8 text-white font-medium">
          <li><Link to="/" className="hover:text-cyan-400">Home</Link></li>
          <li><Link to="/about" className="hover:text-cyan-400">About</Link></li>
          <li><Link to="/project" className="hover:text-cyan-400">Projects</Link></li>
        </ul>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div className="flex flex-col items-center bg-slate-800 text-white font-medium md:hidden">
          <Link to="/" className="py-2 hover:text-cyan-400">Home</Link>
          <Link to="/about" className="py-2 hover:text-cyan-400">About</Link>
          <Link to="/project" className="py-2 hover:text-cyan-400">Projects</Link>
        </div>
      )}
    </nav>

        </>
    )
}
export default Nav;