import { Search, MapPin } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
          Seamless Appointment Booking
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          Find and book top-rated service providers in your area. From doctors to barbers, we've got you covered.
        </p>

        {/* Search Bar */}
        <div className="mt-10 max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-4 p-2 bg-white rounded-xl shadow-lg border border-gray-200">
            <div className="w-full flex items-center">
              <Search className="h-5 w-5 text-gray-400 mx-3" />
              <input
                type="text"
                placeholder="Search for a service or provider"
                className="w-full py-2 bg-transparent focus:outline-none text-gray-800"
              />
            </div>
            <div className="w-full sm:w-px h-px sm:h-8 bg-gray-200"></div>
            <div className="w-full flex items-center">
              <MapPin className="h-5 w-5 text-gray-400 mx-3" />
              <input
                type="text"
                placeholder="Location (e.g., New York, NY)"
                className="w-full py-2 bg-transparent focus:outline-none text-gray-800"
              />
            </div>
            <button className="w-full sm:w-auto flex-shrink-0 bg-[#111827] hover:bg-[#1f2937] text-white font-semibold py-2.5 px-6 rounded-lg transition-colors duration-300 shadow-sm">
              Find
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

