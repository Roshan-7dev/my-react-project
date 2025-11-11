import { farmHousesData } from '../types/farmhouse';

// MEDIA ASSETS TAG
// Farm house card displays the first image from each farm house
// FARM IMAGE URL: Update the images array in farmHousesData (src/types/farmhouse.ts)
// Card shows the first image: farmHousesData[name].images[0]

interface FarmHouseCardProps {
  name: string;
  image: string;
  onClick: () => void;
}

export default function FarmHouseCard({ name, image, onClick }: FarmHouseCardProps) {
  const farmHouse = farmHousesData[name];
  const weekdayPrice = farmHouse?.price || 0;

  return (
    <div
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fadeInUp h-full"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        {/* FARM IMAGE URL: Replace image URL in src/types/farmhouse.ts images array */}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
      </div>

      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-blue-900 px-4 py-2 rounded-full text-sm font-bold">
            ₹{weekdayPrice}/day
          </div>
        </div>

        <div className="transform transition-all duration-500 group-hover:translate-y-[-8px]">
          <h3
            className="text-3xl font-bold text-white mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {name}
          </h3>
          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
            <span className="text-blue-400 font-semibold">View Details</span>
            <svg
              className="w-5 h-5 text-blue-400 transform group-hover:translate-x-2 transition-transform duration-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
        <button
          onClick={onClick}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-bold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
