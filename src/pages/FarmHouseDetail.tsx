import { useState } from 'react';
import { ArrowLeft, MapPin, Instagram, Droplets, Flame, Bike, Monitor, Wind, ChevronLeft, ChevronRight } from 'lucide-react';
import DateRangeBookingModal from '../components/DateRangeBookingModal';
import Footer from '../components/Footer';
import { farmHousesData } from '../types/farmhouse';

// MEDIA ASSETS TAG
// Detail page gallery carousel displays all 7 images and 3 videos for each farm house
// FARM IMAGE URL: Update images array in src/types/farmhouse.ts (each farm house has 7 images)
// FARM VIDEO URL: Update videos array for Vimeo embeds in src/types/farmhouse.ts (each farm house has 3 videos)
// MAP URL EMBED: Update mapUrl in src/types/farmhouse.ts for each farm house
// CHANGE PHONE NUMBER: Update in src/components/DateRangeBookingModal.tsx line 7

interface FarmHouseDetailProps {
  farmHouseName: string;
  onBack: () => void;
}

const amenityIcons: Record<string, JSX.Element> = {
  'Swimming Pool': <Droplets className="text-blue-600" size={24} />,
  'Bonfire': <Flame className="text-orange-600" size={24} />,
  'Cycling Track': <Bike className="text-green-600" size={24} />,
  'Projector & Outdoor Screening': <Monitor className="text-purple-600" size={24} />,
  'Fully Air-Conditioned Bedrooms': <Wind className="text-blue-400" size={24} />,
};

export default function FarmHouseDetail({ farmHouseName, onBack }: FarmHouseDetailProps) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const farmHouse = farmHousesData[farmHouseName];

  if (!farmHouse) {
    return null;
  }

  const allMedia = [...farmHouse.images, ...farmHouse.videos];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % allMedia.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + allMedia.length) % allMedia.length);
  };

  const isVideo = (url: string) => url.includes('vimeo') || url.includes('youtube') || url.includes('video');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors group"
          >
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Home</span>
          </button>
        </div>
      </div>

      {/* HERO IMAGE SECTION: Full-size, responsive image gallery */}
      {/* Farm slider container - responsive height, no fixed cropping */}
      <div className="relative w-full h-[70vh] max-h-[800px] overflow-hidden group bg-black">
        <div className="absolute inset-0 w-full h-full flex items-center justify-center">
          {isVideo(allMedia[currentSlide]) ? (
            <iframe
              src={allMedia[currentSlide]}
              className="w-full h-full"
              allow="autoplay; fullscreen"
              style={{ border: 'none' }}
            />
          ) : (
            <img
              src={allMedia[currentSlide]}
              alt={farmHouse.name}
              className="w-full h-full"
              style={{
                objectFit: 'contain',
                objectPosition: 'center',
                backgroundColor: 'black'
              }}
              loading="lazy"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 duration-300"
        >
          <ChevronLeft size={28} className="text-gray-900" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 duration-300"
        >
          <ChevronRight size={28} className="text-gray-900" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {allMedia.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-8 left-8">
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {farmHouse.name}
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-blue-300 text-lg">Premium Luxury Villa</span>
            <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="animate-fadeInUp">
              <h2
                className="text-4xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                About {farmHouse.name}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {farmHouse.description}
              </p>
            </section>

            <section className="animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <h2
                className="text-4xl font-bold text-gray-900 mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Premium Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {farmHouse.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="flex-shrink-0">
                      {amenityIcons[amenity] || <Droplets className="text-blue-600" size={24} />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{amenity}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* MAP URL EMBED SECTION: Update mapUrl in src/types/farmhouse.ts for each farm house */}
            <section className="animate-fadeInUp" style={{ animationDelay: '400ms' }}>
              <h2
                className="text-4xl font-bold text-gray-900 mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Location
              </h2>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                {/* MAP URL GOES HERE: Edit src/types/farmhouse.ts mapUrl property */}
                <iframe
                  src={farmHouse.mapUrl.replace('maps.app.goo.gl', 'www.google.com/maps/embed?pb=!')}
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                ></iframe>
              </div>
              <a
                href={farmHouse.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 mt-4 text-blue-600 hover:text-blue-700 font-semibold"
              >
                <MapPin size={20} />
                <span>Open in Google Maps</span>
              </a>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* PRICING DISPLAY: Weekday and Weekend prices */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-8 border-2 border-blue-200 animate-fadeInUp">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Pricing</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                    <div>
                      <p className="text-gray-600 text-sm">Weekday Price</p>
                      <p className="text-gray-900 font-semibold text-lg">(Mon-Thu)</p>
                    </div>
                    <p className="text-blue-600 font-bold text-2xl">₹{farmHouse.price}</p>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                    <div>
                      <p className="text-gray-600 text-sm">Weekend Price</p>
                      <p className="text-gray-900 font-semibold text-lg">(Fri-Sun)</p>
                    </div>
                    <p className="text-green-600 font-bold text-2xl">₹{farmHouse.price * 2}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl shadow-2xl p-8 text-white animate-fadeInUp">
                <h3 className="text-2xl font-bold mb-6">Reserve Your Stay</h3>
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-white text-green-900 px-6 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg mb-4"
                >
                  Reserve Now
                </button>
                <p className="text-green-100 text-sm text-center">
                  Send booking request via WhatsApp with date range
                </p>
              </div>

              {/* CHANGE PHONE NUMBER: Contact info displayed below. Update phone in DateRangeBookingModal.tsx */}
              <div className="bg-white rounded-2xl shadow-xl p-8 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Booking Hotline & WhatsApp</p>
                    {/* CHANGE PHONE NUMBER HERE: Update the phone number below */}
                    <a
                      href="tel:+917981634286"
                      className="text-blue-600 font-semibold text-lg hover:text-blue-700"
                    >
                      +91 79816 34286
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Follow Us</h3>
                <a
                  href={farmHouse.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Instagram size={24} className="text-white" />
                  </div>
                  <span className="font-semibold">Instagram</span>
                </a>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl shadow-xl p-8 border-2 border-green-200 animate-fadeInUp" style={{ animationDelay: '600ms' }}>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-green-600 font-bold text-lg">✓ License Approved</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-gray-600 text-sm mt-2">Certified & Verified Property</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <DateRangeBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        farmHouseName={farmHouse.name}
      />
    </div>
  );
}
