import { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { farmHousesData } from '../types/farmhouse';

// CHANGE PHONE NUMBER HERE: Update WhatsApp number in line 24
const WHATSAPP_PHONE = '7981634286';

interface DateRangeBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  farmHouseName?: string;
}

export default function DateRangeBookingModal({
  isOpen,
  onClose,
  farmHouseName
}: DateRangeBookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');

  if (!isOpen) return null;

  const today = new Date().toISOString().split('T')[0];
  const farmHouse = farmHouseName ? farmHousesData[farmHouseName] : null;
  const weekdayPrice = farmHouse?.price || 0;
  const weekendPrice = weekdayPrice * 2;

  const calculateDays = () => {
    if (!checkInDate || !checkOutDate) return 0;
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const days = calculateDays();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `-----------------------------------------
📌 Farm House Booking Request

Farm House Name : ${farmHouseName || 'Not Specified'}
Weekday Price (per day) : ₹${weekdayPrice}
Weekend Price (per day) : ₹${weekendPrice}

Booking Details:
Check-in Date  : ${checkInDate}
Check-out Date : ${checkOutDate}
Number of Days : ${days}

Customer Details:
Name  : ${name}
Email : ${email}
Phone : ${phone}

Kindly confirm the availability.
-----------------------------------------`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/91${WHATSAPP_PHONE}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setName('');
    setEmail('');
    setPhone('');
    setCheckInDate('');
    setCheckOutDate('');
    onClose();
  };

  const isFormValid = name && email && phone && checkInDate && checkOutDate && days > 0;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 animate-slideUp max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-green-800 rounded-full mb-4">
            <Calendar size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Reserve Your Stay
          </h2>
          {farmHouseName && (
            <p className="text-green-600 font-semibold">{farmHouseName}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Duration
              </label>
              <div className="w-full px-4 py-3 rounded-lg bg-gray-50 border-2 border-gray-200 flex items-center justify-center">
                <span className="text-lg font-bold text-green-600">
                  {days > 0 ? `${days} ${days === 1 ? 'Day' : 'Days'}` : 'Select dates'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Check-in Date
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                min={today}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Check-out Date
              </label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                min={checkInDate || today}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {days > 0 && (
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border-2 border-green-200">
              <h3 className="font-bold text-gray-900 mb-4">Pricing Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Weekday Price (Mon-Thu)</span>
                  <span className="font-semibold text-gray-900">₹{weekdayPrice}/day</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Weekend Price (Fri-Sun)</span>
                  <span className="font-semibold text-gray-900">₹{weekendPrice}/day</span>
                </div>
                <div className="border-t border-gray-300 pt-3 flex justify-between">
                  <span className="font-semibold text-gray-900">Total Duration</span>
                  <span className="font-semibold text-green-600">{days} days</span>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full px-6 py-4 rounded-lg font-bold text-lg transform hover:scale-[1.02] transition-all duration-300 shadow-lg ${
              isFormValid
                ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Send Booking Request
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          You'll be redirected to WhatsApp to confirm your booking
        </p>
      </div>
    </div>
  );
}
