import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

function Home() {
  useEffect(() => {
    Aos.init({
      duration: 1000,
      easing: "ease",
      once: false,
    });
  }, []);

  return (
    <div className="relative flex  flex-col-reverse md:flex-row   bg-gradient-to-r from-yellow-400 to-green-600 p-4 md:justify-between p-30 min-h-screen overflow-hidden gap-6 md:gap-0">
      {/* Background Shapes */}
      <div className="absolute top-10 right-10 w-40 h-40 md:w-[500px] md:h-[500px] md:top-[10%] md:right-[10%] bg-yellow-400 rounded-full opacity-20"></div>
      <div className="absolute bottom-10 left-10 w-20 h-20 md:w-[250px] md:h-[250px] md:bottom-[10%] md:left-[10%] bg-green-800 rounded-full opacity-20"></div>

      {/* Text Section */}
      <div
        className="z-10 md:max-w-xl text-center md:text-left"
        data-aos="fade-right"
      >
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-[#291F06] leading-snug md:leading-tight">
          Dukamo <br />
          <span className="text-green-900">coffee export</span>
        </h1>
        <p className="mt-2 sm:mt-4 text-sm sm:text-base md:text-lg text-[#333] font-semibold max-w-xs sm:max-w-md md:max-w-md mx-auto md:mx-0">
          With a keen eye for quality and a deep understanding of the coffee industry,
          we have rapidly built a trusted network of premier growers and cooperatives.
        </p>
        <button className="mt-4 sm:mt-6 px-6 py-2 sm:px-8 sm:py-4 rounded-lg bg-gradient-to-r from-yellow-600 to-green-600 font-bold text-[#3f3900] shadow-md">
          discover more
        </button>
      </div>

      {/* Image Section */}
      <div className="z-10" data-aos="fade-left">
        <img
          src="./coffee-bean-768x604.png"
          alt="Coffee beans"
          className="w-60 sm:w-64 md:w-96 lg:w-[600px] h-auto object-contain mx-auto "
        />
      </div>
    </div>
  );
}

export default Home;
