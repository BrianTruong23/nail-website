'use client';

import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format, addDays, setHours, setMinutes } from 'date-fns';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface BookingData {
  service: string;
  date: Date | null;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

const services = [
  { id: 'classic-manicure', name: 'Classic Manicure', price: '$35', duration: '45 min' },
  { id: 'gel-manicure', name: 'Gel Manicure', price: '$50', duration: '60 min' },
  { id: 'deluxe-spa-manicure', name: 'Deluxe Spa Manicure', price: '$65', duration: '75 min' },
  { id: 'classic-pedicure', name: 'Classic Pedicure', price: '$45', duration: '60 min' },
  { id: 'gel-pedicure', name: 'Gel Pedicure', price: '$60', duration: '75 min' },
  { id: 'luxury-spa-pedicure', name: 'Luxury Spa Pedicure', price: '$85', duration: '90 min' },
  { id: 'acrylic-full-set', name: 'Acrylic Full Set', price: '$65', duration: '90 min' },
  { id: 'dip-powder', name: 'Dip Powder Nails', price: '$55', duration: '75 min' },
  { id: 'nail-art', name: 'Nail Art (per nail)', price: '$5-15', duration: '15 min' },
];

// Generate time slots from 9 AM to 7 PM
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 19; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      if (hour === 19 && minute > 0) break; // Stop at 7:00 PM
      const time = setMinutes(setHours(new Date(), hour), minute);
      slots.push(format(time, 'h:mm a'));
    }
  }
  return slots;
};

const timeSlots = generateTimeSlots();

export default function BookingPage() {
  const [bookingData, setBookingData] = useState<BookingData>({
    service: '',
    date: null,
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleDateChange = (value: Value) => {
    if (value instanceof Date) {
      setBookingData({ ...bookingData, date: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfirmed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const minDate = new Date(); // Today
  const maxDate = addDays(new Date(), 90); // 90 days from now

  const selectedService = services.find(s => s.id === bookingData.service);

  if (isConfirmed) {
    return (
      <div className="min-h-screen bg-gray-50 section-padding">
        <div className="container-custom max-w-2xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for booking with Luxe Nails & Spa
            </p>
            
            <div className="bg-primary-50 rounded-xl p-6 mb-8 text-left">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Appointment Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-semibold">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-semibold">
                    {bookingData.date ? format(bookingData.date, 'MMMM d, yyyy') : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-semibold">{bookingData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-semibold">{selectedService?.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-semibold">{selectedService?.price}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <p className="text-sm text-blue-800">
                A confirmation email has been sent to <strong>{bookingData.email}</strong>
              </p>
            </div>

            <button
              onClick={() => {
                setIsConfirmed(false);
                setBookingData({
                  service: '',
                  date: null,
                  time: '',
                  name: '',
                  email: '',
                  phone: '',
                  notes: '',
                });
              }}
              className="btn-primary"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">Book an Appointment</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Choose your service, select a date and time, and we'll see you soon!
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding">
        <div className="container-custom max-w-6xl">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Service, Date, Time Selection */}
              <div className="lg:col-span-2 space-y-8">
                {/* Service Selection */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Select a Service</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <label
                        key={service.id}
                        className={`relative flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          bookingData.service === service.id
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="service"
                          value={service.id}
                          checked={bookingData.service === service.id}
                          onChange={(e) => setBookingData({ ...bookingData, service: e.target.value })}
                          className="sr-only"
                          required
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-semibold text-gray-900">{service.name}</span>
                            <span className="text-primary-600 font-bold">{service.price}</span>
                          </div>
                          <span className="text-sm text-gray-500">{service.duration}</span>
                        </div>
                        {bookingData.service === service.id && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" stroke="currentColor">
                              <path d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Choose a Date</h2>
                  <div className="calendar-wrapper">
                    <Calendar
                      onChange={handleDateChange}
                      value={bookingData.date}
                      minDate={minDate}
                      maxDate={maxDate}
                      className="custom-calendar mx-auto"
                      locale="en-US"
                    />
                  </div>
                </div>

                {/* Time Selection */}
                {bookingData.date && (
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Select a Time</h2>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                      {timeSlots.map((slot) => (
                        <label
                          key={slot}
                          className={`relative flex items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all text-center ${
                            bookingData.time === slot
                              ? 'border-primary-600 bg-primary-600 text-white'
                              : 'border-gray-200 hover:border-primary-300 text-gray-700'
                          }`}
                        >
                          <input
                            type="radio"
                            name="time"
                            value={slot}
                            checked={bookingData.time === slot}
                            onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                            className="sr-only"
                            required
                          />
                          <span className="text-sm font-medium">{slot}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Customer Info */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={bookingData.name}
                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={bookingData.email}
                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                        Special Requests
                      </label>
                      <textarea
                        id="notes"
                        value={bookingData.notes}
                        onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="Any special requests or preferences..."
                      />
                    </div>

                    {/* Booking Summary */}
                    {bookingData.service && bookingData.date && bookingData.time && (
                      <div className="border-t border-gray-200 pt-4 mt-6">
                        <h3 className="font-semibold text-gray-900 mb-3">Booking Summary</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Service:</span>
                            <span className="font-medium text-right">{selectedService?.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Date:</span>
                            <span className="font-medium">
                              {format(bookingData.date, 'MMM d, yyyy')}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Time:</span>
                            <span className="font-medium">{bookingData.time}</span>
                          </div>
                          <div className="flex justify-between text-lg font-bold text-primary-600 pt-2 border-t">
                            <span>Total:</span>
                            <span>{selectedService?.price}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full btn-primary mt-6"
                      disabled={!bookingData.service || !bookingData.date || !bookingData.time}
                    >
                      Confirm Booking
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
