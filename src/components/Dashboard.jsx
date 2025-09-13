import React from 'react'
import { useEventContext } from '../context/EventContext'
import EventCard from './EventCard'
import { Calendar, Users, MapPin, CheckSquare, TrendingUp, Clock } from 'lucide-react'

export default function Dashboard() {
  const { state } = useEventContext()
  const { events, tasks, attendees, vendors } = state

  const upcomingEvents = events.filter(event => new Date(event.date) > new Date()).slice(0, 3)
  const pendingTasks = tasks.filter(task => task.status === 'pending').length
  const totalAttendees = attendees.length
  const activeVendors = vendors.length

  const stats = [
    { name: 'Upcoming Events', value: upcomingEvents.length, icon: Calendar, color: 'text-primary' },
    { name: 'Pending Tasks', value: pendingTasks, icon: Clock, color: 'text-warning' },
    { name: 'Total Attendees', value: totalAttendees, icon: Users, color: 'text-secondary' },
    { name: 'Active Vendors', value: activeVendors, icon: MapPin, color: 'text-accent' },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="card p-6 gradient-bg text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Welcome to EventFlow</h1>
            <p className="text-white/90">Effortless event planning, from concept to completion.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button className="bg-white text-primary px-6 py-2 rounded-md font-medium hover:bg-gray-50 transition-colors duration-base">
              Create New Event
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Upcoming Events */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Upcoming Events</h2>
          <button className="text-primary hover:text-primary/80 font-medium">View All</button>
        </div>
        {upcomingEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} variant="upcoming" />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No upcoming events scheduled</p>
            <button className="mt-2 btn-primary">Create Your First Event</button>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Tasks</h3>
          <div className="space-y-3">
            {tasks.slice(0, 4).map((task) => (
              <div key={task.id} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                <CheckSquare className={`w-5 h-5 ${
                  task.status === 'completed' ? 'text-success' : 
                  task.status === 'in-progress' ? 'text-warning' : 'text-gray-400'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{task.name}</p>
                  <p className="text-xs text-gray-500">{task.assignee} • Due {task.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Registration Rate</span>
              <span className="text-sm font-medium text-success">78%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-success h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Budget Utilization</span>
              <span className="text-sm font-medium text-primary">65%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Vendor Satisfaction</span>
              <span className="text-sm font-medium text-secondary">92%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-secondary h-2 rounded-full" style={{ width: '92%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}