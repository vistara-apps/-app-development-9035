import React, { useState } from 'react'
import { useEventContext } from '../context/EventContext'
import { MapPin, Users, Mail, Plus, Calendar, Search } from 'lucide-react'

export default function VenueBooking() {
  const { state, dispatch } = useEventContext()
  const { venues, events } = state
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDate, setSelectedDate] = useState('')

  const filteredVenues = venues.filter(venue => {
    const matchesSearch = venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         venue.address.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const getVenueBookings = (venueId) => {
    return events.filter(event => event.venueId === venueId)
  }

  const isVenueAvailable = (venueId, date) => {
    if (!date) return true
    const bookings = getVenueBookings(venueId)
    return !bookings.some(event => event.date === date)
  }

  const handleCreateVenue = (venueData) => {
    const newVenue = {
      id: Date.now(),
      ...venueData
    }
    dispatch({ type: 'ADD_VENUE', payload: newVenue })
    setShowCreateForm(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Venue Booking</h1>
          <p className="mt-1 text-sm text-gray-500">Discover and book the perfect venues for your events</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Venue</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search venues by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Venues Grid */}
      {filteredVenues.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVenues.map((venue) => {
            const bookings = getVenueBookings(venue.id)
            const isAvailable = isVenueAvailable(venue.id, selectedDate)
            
            return (
              <VenueCard
                key={venue.id}
                venue={venue}
                bookings={bookings}
                isAvailable={isAvailable}
                selectedDate={selectedDate}
              />
            )
          })}
        </div>
      ) : (
        <div className="card p-8 text-center text-gray-500">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No venues found</p>
          <p className="text-sm">Try adjusting your search or add a new venue</p>
        </div>
      )}

      {/* Create Venue Modal */}
      {showCreateForm && (
        <CreateVenueModal
          onClose={() => setShowCreateForm(false)}
          onSave={handleCreateVenue}
        />
      )}
    </div>
  )
}

function VenueCard({ venue, bookings, isAvailable, selectedDate }) {
  return (
    <div className="card p-4 hover:shadow-popover transition-shadow duration-base">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{venue.name}</h3>
        {selectedDate && (
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            isAvailable ? 'bg-success text-white' : 'bg-error text-white'
          }`}>
            {isAvailable ? 'Available' : 'Booked'}
          </span>
        )}
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2" />
          <span className="line-clamp-1">{venue.address}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <Users className="w-4 h-4 mr-2" />
          <span>Capacity: {venue.capacity} guests</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <Mail className="w-4 h-4 mr-2" />
          <span className="line-clamp-1">{venue.contact}</span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600">
          <span className="font-medium">Layout:</span> {venue.floorPlan}
        </p>
      </div>

      {bookings.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Upcoming Bookings:</p>
          <div className="space-y-1">
            {bookings.slice(0, 2).map((event) => (
              <div key={event.id} className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                {event.name} - {event.date}
              </div>
            ))}
            {bookings.length > 2 && (
              <p className="text-xs text-gray-500">+{bookings.length - 2} more</p>
            )}
          </div>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-500 hover:text-primary rounded-md hover:bg-gray-100">
            <Mail className="w-4 h-4" />
          </button>
          <button className="p-2 text-gray-500 hover:text-primary rounded-md hover:bg-gray-100">
            <Calendar className="w-4 h-4" />
          </button>
        </div>
        
        <button className={`text-sm font-medium px-3 py-1 rounded-md ${
          isAvailable && selectedDate
            ? 'btn-primary text-white'
            : 'text-primary hover:text-primary/80'
        }`}>
          {isAvailable && selectedDate ? 'Book Now' : 'View Details'}
        </button>
      </div>
    </div>
  )
}

function CreateVenueModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    capacity: '',
    contact: '',
    floorPlan: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      ...formData,
      capacity: parseInt(formData.capacity)
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="relative card p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Venue</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Venue Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
            <input
              type="number"
              required
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
            <input
              type="email"
              required
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Floor Plan Description</label>
            <textarea
              required
              value={formData.floorPlan}
              onChange={(e) => setFormData({ ...formData, floorPlan: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              rows="3"
            />
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Add Venue
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}