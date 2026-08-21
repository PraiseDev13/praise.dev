function Project () {

    return(
        <>
        <section id="projects" class="py-24 bg-slate-950 text-white">
    <div class="max-w-7xl mx-auto px-6">




       
        <div class="flex items-center gap-4 mb-12">
            <div class="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-cyan-400" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M20 13V7a2 2 0 00-2-2h-3V3H9v2H6a2 2 0 00-2 2v6m16 0v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6m16 0H4" />
                </svg>
            </div>

            <div>
                <p class="uppercase text-sm tracking-[5px] text-gray-400">
                    Selected Work
                </p>

                <h2 class="text-5xl font-bold">
                    My Projects
                </h2>
            </div>
        </div>

        
        <div class="grid gap-8 md:grid-cols-2">

           
            <div class="rounded-3xl border border-slate-800 bg-slate-900 p-8 hover:border-cyan-400 transition">

               

                <h3 class="mt-6 text-3xl font-bold">
                    Ecommerce website
                </h3>

                <p class="mt-4 text-gray-400 leading-7">
                 this is an ecommerce website call HHGV is a bussiness website.
                </p>
  
                 <p class="mt-4 text-blue-900 leading-7">
                    <a href="https://github.com/PraiseDev13/hhgv">https://github.com/PraiseDev13/hhgv</a>
                </p>
                <div class="mt-6 flex flex-wrap gap-2">
                    <span class="rounded-full bg-slate-800 px-3 py-1 text-sm">laravel</span>
                       <span class="rounded-full bg-slate-800 px-3 py-1 text-sm">Livewire</span>
                          <span class="rounded-full bg-slate-800 px-3 py-1 text-sm">tailwind</span>
                             <span class="rounded-full bg-slate-800 px-3 py-1 text-sm">mysql</span>
                   
                </div>
              

            </div>
            </div>
            </div>


            

           

             
            </section >
        </>
    )
}

export default Project ;