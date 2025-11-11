import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FarmHouseCard from '../components/FarmHouseCard';
import { farmHousesData } from '../types/farmhouse';

// MEDIA ASSETS TAG
// Hero section image: https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg
// This section uses 1 hero image for the background
// To change hero image, update the image URL in line 35

interface HomePageProps {
  onFarmHouseClick: (name: string) => void;
}

export default function HomePage({ onFarmHouseClick }: HomePageProps) {

  const farmHouseList = [
    'Nature',
    'Casablanca',
    'Santorini',
    'Creek Valley',
    'Le Ceilo',
    'Dream Land Farm Stay'
  ];

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918019609632?text=I%20want%20to%20book%20a%20farmhouse', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* HOMEPAGE HERO SECTION: Update background image URL below */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* HOMEPAGE BACKGROUND IMAGE URL: Replace the image URL below */}
          <img
            src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg"
            alt="Luxury Farm House"
            className="w-full h-full object-cover animate-slowZoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto animate-fadeInUp">
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            One Stop for Farm Houses
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-blue-200 mb-8 font-light tracking-wide">
            Premium Luxury Farm Stays & Event Villas in Hyderabad
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleWhatsAppClick}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-green-500/50 animate-pulse-slow"
            >
              Enquire Now
            </button>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 backdrop-blur-md border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
            >
              View Farm Houses
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Premium Farm Houses
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Discover our exclusive collection of luxury farm houses, each offering unique experiences and world-class amenities
            </p>
            <p className="text-lg text-blue-600 font-semibold max-w-2xl mx-auto bg-blue-50 px-6 py-3 rounded-full">
              You can book any of these farm houses by viewing it. Each card has a booking button for your convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {farmHouseList.map((name, index) => (
              <div
                key={name}
                style={{
                  animationDelay: `${index * 150}ms`
                }}
              >
                <FarmHouseCard
                  name={name}
                  image={farmHousesData[name].images[0]}
                  onClick={() => onFarmHouseClick(name)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">
              Ready to book your dream farm stay? Contact us today!
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 animate-fadeInUp">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600 mb-1">Phone (Booking)</p>
                    <a href="tel:+918019609632" className="text-blue-600 font-semibold text-lg hover:text-blue-700">
                      +91 80196 09632
                    </a>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">WhatsApp (Owner)</p>
                    <a href="https://wa.me/917981634286" className="text-blue-600 font-semibold text-lg hover:text-blue-700">
                      +91 79816 34286
                    </a>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Location</p>
                    <p className="text-gray-900 font-semibold">Hyderabad, Telangana</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Booking</h3>
                <p className="text-gray-600 mb-4">
                  Click below to book instantly via WhatsApp or explore our farm houses above.
                </p>
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  WhatsApp Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
