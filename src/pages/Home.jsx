import { Link } from "react-router-dom";
import pic from '../assets/pic1.PNG'
function Home () {

    

    return(
        <>
         <h1>Home</h1>
         <section id="home" class="relative min-h-screen bg-[#071A35] overflow-hidden flex items-center justify-center">

 <div class="absolute inset-0">
        <div class="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/30 blur-[180px]"></div>
    </div>
    
     <div class="relative z-10 text-center px-6 max-w-3xl">

          <div class="mx-auto mb-6 h-40 w-40 rounded-full  flex justify-center mb-8 flex items-center justify-center text-5xl font-bold text-white shadow-[0_0_80px_rgba(0,0,0,0.12)] overflow-hidden">
        
            <img src={pic}
            class="w-full h-full rounded-full object-cover"/>

        </div>
   <h1 class="mt-8 text-4xl md:text-4xl font-extrabold text-white">
           My name is  praise omobude
        </h1>

    
        <p class="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed">
        Full stack web developer building full-stack web apps with Php , Laravel, Livewire, Filament, React and Tailwind CSS. and more
        </p>

        
        <div class="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/about"
                class="rounded-full bg-white px-8 py-3 font-semibold text-slate-900 hover:bg-slate-200 transition">
                About Me
            </Link>

            <Link to="/project"
                class="rounded-full border border-slate-500 px-8 py-3 font-semibold text-white hover:bg-white hover:text-slate-900 transition">
                My Project
            </Link>
        </div>
     </div>
 </section>

 

        </>
       

    )
}

export default Home ;