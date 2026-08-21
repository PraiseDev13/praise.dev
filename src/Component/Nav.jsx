import {Link} from 'react-router-dom'
function Nav () {

    return(
        <>
      <nav class="fixed top-0 left-0 w-full z-50 bg-slate-900">
  <div class="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">

    <h1 class="text-2xl font-bold text-white">
      Praise.dev<span class="text-cyan-400">.</span>
    </h1>

    {/* Mobile menu button */}
    <button class="md:hidden text-white focus:outline-none" id="menu-btn">
      
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </button>

    {/* Desktop menu */}
    <ul class="hidden md:flex items-center gap-8 text-white font-medium">
      <li><Link to="/" class="hover:text-cyan-400">Home</Link></li>
      <li><Link to="/about" class="hover:text-cyan-400">About</Link></li>
      <li><Link to="/project" class="hover:text-cyan-400">Projects</Link></li>
    </ul>
  </div>

  {/* Mobile menu (hidden by default) */}
  <div class="hidden flex-col items-center bg-slate-800 text-white font-medium md:hidden" id="mobile-menu">
    <Link to="/" class="py-2 hover:text-cyan-400">Home</Link>
    <Link to="/about" class="py-2 hover:text-cyan-400">About</Link>
    <Link to="/project" class="py-2 hover:text-cyan-400">Projects</Link>
  </div>
</nav>

        </>
    )
}
export default Nav;