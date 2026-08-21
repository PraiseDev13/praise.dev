import {Link} from 'react-router-dom'
function Nav () {

    return(
        <>
    <nav class="fixed top-0 left-0 w-full z-50 bg-slate-900">
  <div class="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">

    <h1 class="text-2xl font-bold text-white">
      Praise.dev<span class="text-cyan-400">.</span>
    </h1>

    {/* Show menu at small screens (≥640px) */}
    <ul class="hidden sm:flex lg:flex xl:flex items-center gap-8 text-white font-medium">
      <li><Link to="/" class="hover:text-cyan-400">Home</Link></li>
      <li><Link to="/about" class="hover:text-cyan-400">About</Link></li>
      <li><Link to="/project" class="hover:text-cyan-400">Projects</Link></li>
    </ul>

  </div>
</nav>


        </>
    )
}
export default Nav;