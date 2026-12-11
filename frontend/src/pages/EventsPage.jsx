import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEvents() {
      setLoading(true);
      const res = await api.getEvents();
      if (res.events) setEvents(res.events);
      setLoading(false);
    }
    loadEvents();
  }, []);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            FIELD DRIVES & SUMMITS
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Upcoming POZHIL Events
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Register for upcoming tree planting rallies, water harvesting workshops, and youth eco-summits across Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {loading ? (
          <div className="py-20 text-center text-gray-400">Loading events calendar...</div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {events.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
