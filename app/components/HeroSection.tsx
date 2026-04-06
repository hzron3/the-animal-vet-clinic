import Link from "next/link";
import {
  FaHeart,
  FaShieldAlt,
  FaFlask,
  FaCut,
  FaStar,
  FaAppleAlt,
  FaCheck,
  FaGraduationCap,
  FaUsers,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";
import { MdStar } from "react-icons/md";

const HeroSection = () => {
  const services = [
    {
      icon: <FaHeart className="w-8 h-8 text-[#556a2d]" />,
      title: "General Checkups",
      description:
        "Comprehensive health checkups to keep your pets happy and healthy.",
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 text-[#556a2d]" />,
      title: "Vaccinations",
      description:
        "Protect your pets with essential vaccinations and preventive care.",
    },
    {
      icon: <FaFlask className="w-8 h-8 text-[#556a2d]" />,
      title: "Emergency Care",
      description:
        "Round-the-clock urgent medical attention for unexpected situations.",
    },
    {
      icon: <FaCut className="w-8 h-8 text-[#556a2d]" />,
      title: "Grooming",
      description:
        "Professional grooming services to keep pets clean, neat, and stylish.",
    },
    {
      icon: <FaStar className="w-8 h-8 text-[#556a2d]" />,
      title: "Surgery",
      description:
        "Safe and modern surgical procedures handled by experienced veterinarians.",
    },
    {
      icon: <FaAppleAlt className="w-8 h-8 text-[#556a2d]" />,
      title: "Nutrition Plans",
      description:
        "Personalized diet and nutrition guidance for optimal pet health.",
    },
  ];

  return (
    <>
      <div className="w-full h-[80vh] sm:h-[85vh] relative flex flex-col justify-center items-center overflow-hidden">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/dogs_playing.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70 pointer-events-none"></div>

        {/* Main content */}
        <div className="w-full max-w-6xl text-start relative z-10 px-4 sm:px-6 lg:px-8">
          {/* Hashtag badge */}
          <div className="mb-4 flex justify-center md:justify-start">
            <span className="inline-block bg-[#556a2d]/20 text-[#dfeed1] text-lg sm:text-xl text-white px-3 py-1 rounded-full text-sm font-semibold tracking-wide">
              #ForEveryKenyanPet
            </span>
          </div>

          {/* Title + tagline */}
          <h1 className="text-center md:text-left text-white text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight drop-shadow-2xl">
            <span className="block text-[#dfeed1]">
              The Animal Doctor <br className="flex sm:hidden" />
              <span className="text-white font-light">
                #Home of Healthy Pets
              </span>
            </span>
          </h1>

          {/* CTA buttons */}
          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-3">
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 text-base sm:text-lg px-5 sm:px-7 py-2.5 sm:py-3 bg-[#556a2d] rounded-lg text-white hover:bg-[#556a2d]/80 hover:scale-105 transition-all duration-300 ease-in-out shadow-md hover:shadow-xl font-semibold"
            >
              <FaCalendarAlt className="h-4 w-4" />
              Book Appointment
            </Link>
            <Link
              href="/about-us#our-story"
              className="inline-flex items-center gap-2 text-base sm:text-lg px-5 sm:px-7 py-2.5 sm:py-3 bg-white/10 border border-white/30 rounded-lg text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 ease-in-out shadow-md hover:shadow-xl backdrop-blur-sm"
            >
              Discover Our Story
              <FaArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="hidden w-full max-w-6xl absolute bottom-2 sm:bottom-4 md:bottom-6 lg:bottom-10 md:flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-12 z-10 px-2 sm:px-4">
          {/* Pets Treated */}
          <div className="flex flex-col items-center text-center border-r border-[#556a2d]/50 pr-2 sm:pr-4 md:pr-6 last:border-r-0 min-w-[60px] sm:min-w-[100px]">
            <FaCheck className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#556a2d] mb-1 sm:mb-2" />
            <span className="text-white text-base sm:text-xl md:text-2xl font-bold drop-shadow-md">
              5,000+
            </span>
            <span className="text-gray-300 text-[10px] sm:text-base md:text-base">
              Pets Treated
            </span>
          </div>

          {/* Years Experience */}
          <div className="flex flex-col items-center text-center border-r border-[#556a2d]/50 pr-2 sm:pr-4 md:pr-6 last:border-r-0 min-w-[60px] sm:min-w-[100px]">
            <FaGraduationCap className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#556a2d] mb-1 sm:mb-2" />
            <span className="text-white text-base sm:text-xl md:text-2xl font-bold drop-shadow-md">
              15+
            </span>
            <span className="text-gray-300 text-[10px] sm:text-base md:text-base">
              Years Experience
            </span>
          </div>

          {/* Happy Pet Owners */}
          <div className="flex flex-col items-center text-center border-r border-[#556a2d]/50 pr-2 sm:pr-4 md:pr-6 last:border-r-0 min-w-[60px] sm:min-w-[100px]">
            <FaUsers className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#556a2d] mb-1 sm:mb-2" />
            <span className="text-white text-base sm:text-xl md:text-2xl font-bold drop-shadow-md">
              2,000+
            </span>
            <span className="text-gray-300 text-[10px] sm:text-base md:text-base">
              Happy Pet Owners
            </span>
          </div>

          {/* Client Satisfaction */}
          <div className="flex flex-col items-center text-center pr-2 sm:pr-4 md:pr-6 last:border-r-0 min-w-[60px] sm:min-w-[100px]">
            <MdStar className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#556a2d] mb-1 sm:mb-2" />
            <span className="text-white text-base sm:text-xl md:text-2xl font-bold drop-shadow-md">
              98%
            </span>
            <span className="text-gray-300 text-[10px] sm:text-base md:text-base">
              Client Satisfaction
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
