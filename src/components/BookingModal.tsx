import { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { farmHousesData } from '../types/farmhouse';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  farmHouseName?: string;
}

export default function BookingModal({ isOpen, onClose, farmHouseName }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const farmHouse = farmHouseName ? farmHousesData[farmHouseName] : null;
    const price = farmHouse?.price || 0;
    const whatsappPhone = farmHouse?.phone || '7981634286';

    const message = `-----------------------------------------
📌 Farm House Booking Request

Farm House Name : ${farmHouseName || 'Not Specified'}
Price (per day) : ₹${price}

Customer Details:
Name        : ${name}
Email       : ${email}
Phone       : ${phone}
Booking Date: ${selectedDate}

Kindly confirm the availability.
-----------------------------------------`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/91${whatsappPhone}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setName('');
    setEmail('');
    setPhone('');
    setSelectedDate('');
    onClose();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-slideUp">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full mb-4">
            <Calendar size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Book Your Stay
          </h2>
          {farmHouseName && (
            <p className="text-blue-600 font-semibold">{farmHouseName}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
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
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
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
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
              placeholder="Your phone number"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={today}
              required
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-blue-900 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Confirm Booking
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          You'll be redirected to WhatsApp to complete your booking
        </p>
      </div>
    </div>
  );
}
