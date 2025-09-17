import user_info from "../../data/user_info.js";
import { IoIosArrowForward } from "react-icons/io";

function Hero() {
  return (
    <section
  id="hero"
  className="relative w-full bg-gradient-to-br from-white via-gray-50 to-gray-100 
             dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 
             mt-6 py-12 sm:py-16 md:py-20 
             px-6 sm:px-8 lg:px-20"
>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <h2 className="text-sm uppercase tracking-wider text-red-500 dark:text-red-400 font-semibold">
            {user_info.main.role}
          </h2>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
  <span className="inline-block bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 
                   bg-clip-text text-transparent animate-[shine_2s_linear_infinite] 
                   hover:scale-105 transition-transform duration-500">
    {user_info.main.name}
  </span>
</h1>

          <p className="mt-5 text-base sm:text-lg text-gray-700 dark:text-zinc-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {user_info.main.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="px-7 py-3 rounded-xl bg-red-600 text-white font-medium shadow-md hover:bg-red-700 transition duration-300 text-center"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-xl border border-gray-700 dark:border-gray-200 font-medium hover:bg-gray-100 dark:hover:bg-zinc-700 transition duration-300 flex items-center justify-center gap-2 text-center"
            >
              <span>Contact</span>
              <IoIosArrowForward className="text-lg" />
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={user_info.main.photo}
            alt={user_info.main.name}
            className="w-56 sm:w-64 lg:w-[320px] rounded-2xl shadow-xl transform hover:scale-[1.02] transition duration-500 ease-in-out"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
