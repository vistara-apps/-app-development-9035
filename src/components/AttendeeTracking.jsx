import React, { useState } from 'react'
import { useEventContext } from '../context/EventContext'
import { UserCheck, Search, Filter, Plus, Mail, Star, Download } from 'lucide-react'

export default function AttendeeTracking() {
  const { state, dispatch } = useEventContext()
  const { attendees, events } = state
  const [searchTerm, setSearchTerm] = useState('')
  const [filterEvent, setFilterEvent] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showCreateForm, setShowCreateForm] = useState(false)

  const filteredAttendees = attendees.filter(attendee => {
    const matchesSearch = attendee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         attendee.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesEvent = filterEvent === 'all' || attendee.eventId === parseInt(filterEvent)
    const matchesStatus = filterStatus === 'all' || attendee.attendanceStatus === filterStatus
    return matchesSearch && matchesEvent && matchesStatus
  })

  const getEventName = (eventId) => {
    const event = events.find(e => e.id === eventId)
    return event ? event.name : 'Unknown Event'
  }

  const handleCreateAttendee = (attendeeData) => {
    const newAttendee = {
      id: Date.now(),
      ...attendeeData,
      eventId: parseInt(attendeeData.eventId)
    }
    dispatch({ type: 'ADD_ATTENDEE', payload: newAttendee })
    setShowCreateForm(false)
  }

  const handleUpdateAttendance = (attendeeId, status) => {
    const attendee = attendees.find(a => a.id === attendeeId)
    if (attendee) {
      dispatch({
        type: 'UPDATE_ATTENDEE',
        payload: { ...attendee, attendanceStatus: status }
      })
    }
  }

  const stats = {
    total: attendees.length,
    confirmed: attendees.filter(a => a.attendanceStatus === 'confirmed').length,
    pending: attendees.filter(a => a.attendanceStatus === 'pending').length,
    attended: attendees.filter(a => a.attendanceStatus === 'attended').length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Attendee Tracking</h1>
          <p className="mt-1 text-sm text-gray-500">Monitor guest list registrations and track attendance</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export List</span>
          </button>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Attendee</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center">
            <UserCheck className="w-8 h-8 text-primary" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Attendees</p>
              <p className="text-xl font-semibold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <UserCheck className="w-8 h-8 text-success" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Confirmed</p>
              <p className="text-xl font-semibold text-gray-900">{stats.confirmed}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <UserCheck className="w-8 h-8 text-warning" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-xl font-semibold text-gray-900">{stats.pending}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <UserCheck className="w-8 h-8 text-secondary" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Attended</p>
              <p className="text-xl font-semibold text-gray-900">{stats.attended}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search attendees by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterEvent}
              onChange={(e) => setFilterEvent(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Events</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>{event.name}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="attended">Attended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Attendees List */}
      {filteredAttendees.length > 0 ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Attendee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ticket Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAttendees.map((attendee) => (
                  <AttendeeRow
                    key={attendee.id}
                    attendee={attendee}
                    eventName={getEventName(attendee.eventId)}
                    onUpdateAttendance={handleUpdateAttendance}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="card p-8 text-center text-gray-500">
          <UserCheck className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No attendees found</p>
          <p className="text-sm">Try adjusting your search or add a new attendee</p>
        </div>
      )}

      {/* Create Attendee Modal */}
      {showCreateForm && (
        <CreateAttendeeModal
          events={events}
          onClose={() => setShowCreateForm(false)}
          onSave={handleCreateAttendee}
        />
      )}
    </div>
  )
}

function AttendeeRow({ attendee, eventName, onUpdateAttendance }) {
  const getStatusColor = () => {
    switch (attendee.attendanceStatus) {
      case 'confirmed': return 'bg-success text-white'
      case 'pending': return 'bg-warning text-white'
      case 'attended': return 'bg-secondary text-white'
      default: return 'bg-gray-300 text-gray-700'
    }
  }

  const getTicketTypeColor = () => {
    switch (attendee.ticketType) {
      case 'VIP': return 'bg-purple-100 text-purple-800'
      case 'Premium': return 'bg-blue-100 text-blue-800'
      case 'General': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm font-medium text-gray-900">{attendee.name}</div>
          <div className="text-sm text-gray-500">{attendee.email}</div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">{eventName}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTicketTypeColor()}`}>
          {attendee.ticketType}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor()}`}>
          {attendee.attendanceStatus}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex items-center space-x-2">
          {attendee.attendanceStatus !== 'attended' && (
            <button
              onClick={() => onUpdateAttendance(attendee.id, 'attended')}
              className="text-success hover:text-success/80"
            >
              Mark Attended
            </button>
          )}
          <button className="text-primary hover:text-primary/80">
            <Mail className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  )
}

function CreateAttendeeModal({ events, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventId: '',
    ticketType: 'General',
    attendanceStatus: 'pending'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="relative card p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Attendee</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Event</label>
            <select
              required
              value={formData.eventId}
              onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Select an event</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>{event.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ticket Type</label>
            <select
              value={formData.ticketType}
              onChange={(e) => setFormData({ ...formData, ticketType: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="General">General</option>
              <option value="Premium">Premium</option>
              <option value="VIP">VIP</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={formData.attendanceStatus}
              onChange={(e) => setFormData({ ...formData, attendanceStatus: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="attended">Attended</option>
            </select>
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
              Add Attendee
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}