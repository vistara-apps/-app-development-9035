import React from 'react'
import { useEventContext } from '../context/EventContext'
import { Calendar, MapPin, Users, Clock } from 'lucide-react'
import { format, isToday, isTomorrow, isAfter } from 'date-fns'

export default function EventCard({ event, variant = 'default' }) {
  const { getVenueById } = useEventContext()
  const venue = getVenueById(event.venueId)
  const eventDate = new Date(event.date)

  const getDateDisplay = () => {
    if (isToday(eventDate)) return 'Today'
    if (isTomorrow(eventDate)) return 'Tomorrow'
    return format(eventDate, 'MMM dd, yyyy')
  }

  const getStatusColor = () => {
    switch (event.status) {
      case 'planning': return 'bg-warning text-white'
      case 'confirmed': return 'bg-success text-white'
      case 'completed': return 'bg-gray-500 text-white'
      default: return 'bg-gray-300 text-gray-700'
    }
  }

  const isUpcoming = variant === 'upcoming'
  const isPast = variant === 'past'

  return (
    <div className={`card p-4 hover:shadow-popover transition-shadow duration-base cursor-pointer ${
      isPast ? 'opacity-75' : ''
    }`}>
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{event.name}</h3>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor()}`}>
          {event.status}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          <span>{getDateDisplay()}</span>
          {isToday(eventDate) && (
            <Clock className="w-4 h-4 ml-2 text-warning" />
          )}
        </div>
        
        {venue && (
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2" />
            <span className="line-clamp-1">{venue.name}</span>
          </div>
        )}
        
        <div className="flex items-center text-sm text-gray-600">
          <Users className="w-4 h-4 mr-2" />
          <span>{event.attendeeCount} attendees</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="text-gray-500">Budget:</span>
          <span className="ml-1 font-medium text-gray-900">
            ${event.budget?.toLocaleString() || '0'}
          </span>
        </div>
        
        <button className="text-primary hover:text-primary/80 text-sm font-medium">
          View Details
        </button>
      </div>
    </div>
  )
}