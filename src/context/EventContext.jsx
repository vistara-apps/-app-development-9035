import React, { createContext, useContext, useReducer, useEffect } from 'react'

const EventContext = createContext()

const initialState = {
  events: [],
  vendors: [],
  venues: [],
  attendees: [],
  tasks: [],
  budgets: [],
  selectedEventId: null
}

// Sample data for demonstration
const sampleData = {
  events: [
    {
      id: 1,
      name: "Tech Conference 2024",
      date: "2024-03-15",
      venueId: 1,
      attendeeCount: 250,
      budget: 50000,
      status: "planning"
    },
    {
      id: 2,
      name: "Wedding Reception",
      date: "2024-04-20",
      venueId: 2,
      attendeeCount: 120,
      budget: 25000,
      status: "confirmed"
    }
  ],
  vendors: [
    {
      id: 1,
      name: "Elite Catering Co.",
      contact: "john@elitecatering.com",
      serviceType: "Catering",
      contract: "Signed",
      rating: 4.8,
      eventIds: [1, 2]
    },
    {
      id: 2,
      name: "PhotoPro Studios",
      contact: "info@photopro.com",
      serviceType: "Photography",
      contract: "Pending",
      rating: 4.9,
      eventIds: [1]
    }
  ],
  venues: [
    {
      id: 1,
      name: "Grand Convention Center",
      address: "123 Main St, Downtown",
      capacity: 300,
      contact: "events@grandcc.com",
      floorPlan: "Open Hall with Stage"
    },
    {
      id: 2,
      name: "Garden Pavilion",
      address: "456 Park Ave",
      capacity: 150,
      contact: "bookings@gardenpavilion.com",
      floorPlan: "Outdoor Covered Area"
    }
  ],
  attendees: [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      ticketType: "VIP",
      attendanceStatus: "confirmed",
      feedback: "",
      eventId: 1
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      ticketType: "General",
      attendanceStatus: "pending",
      feedback: "",
      eventId: 1
    }
  ],
  tasks: [
    {
      id: 1,
      name: "Book venue",
      description: "Confirm venue booking and contract",
      dueDate: "2024-02-15",
      assignee: "Sarah Manager",
      status: "completed",
      eventId: 1
    },
    {
      id: 2,
      name: "Finalize catering menu",
      description: "Review and approve final menu options",
      dueDate: "2024-02-20",
      assignee: "Mike Coordinator",
      status: "in-progress",
      eventId: 1
    },
    {
      id: 3,
      name: "Send invitations",
      description: "Design and send event invitations",
      dueDate: "2024-02-25",
      assignee: "Lisa Designer",
      status: "pending",
      eventId: 1
    }
  ],
  budgets: [
    {
      id: 1,
      eventId: 1,
      totalBudget: 50000,
      categories: [
        { name: "Venue", allocated: 20000, spent: 18000 },
        { name: "Catering", allocated: 15000, spent: 12000 },
        { name: "Entertainment", allocated: 10000, spent: 0 },
        { name: "Marketing", allocated: 5000, spent: 3000 }
      ]
    }
  ]
}

function eventReducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return { ...state, ...action.payload }
    case 'ADD_EVENT':
      return { ...state, events: [...state.events, action.payload] }
    case 'UPDATE_EVENT':
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.payload.id ? action.payload : event
        )
      }
    case 'DELETE_EVENT':
      return {
        ...state,
        events: state.events.filter(event => event.id !== action.payload)
      }
    case 'ADD_VENDOR':
      return { ...state, vendors: [...state.vendors, action.payload] }
    case 'UPDATE_VENDOR':
      return {
        ...state,
        vendors: state.vendors.map(vendor =>
          vendor.id === action.payload.id ? action.payload : vendor
        )
      }
    case 'ADD_VENUE':
      return { ...state, venues: [...state.venues, action.payload] }
    case 'ADD_ATTENDEE':
      return { ...state, attendees: [...state.attendees, action.payload] }
    case 'UPDATE_ATTENDEE':
      return {
        ...state,
        attendees: state.attendees.map(attendee =>
          attendee.id === action.payload.id ? action.payload : attendee
        )
      }
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        )
      }
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      }
    case 'SET_SELECTED_EVENT':
      return { ...state, selectedEventId: action.payload }
    default:
      return state
  }
}

export function EventProvider({ children }) {
  const [state, dispatch] = useReducer(eventReducer, initialState)

  useEffect(() => {
    // Load sample data on mount
    dispatch({ type: 'LOAD_DATA', payload: sampleData })
  }, [])

  const value = {
    state,
    dispatch,
    // Helper functions
    getSelectedEvent: () => state.events.find(event => event.id === state.selectedEventId),
    getEventTasks: (eventId) => state.tasks.filter(task => task.eventId === eventId),
    getEventAttendees: (eventId) => state.attendees.filter(attendee => attendee.eventId === eventId),
    getEventBudget: (eventId) => state.budgets.find(budget => budget.eventId === eventId),
    getVenueById: (venueId) => state.venues.find(venue => venue.id === venueId),
  }

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  )
}

export function useEventContext() {
  const context = useContext(EventContext)
  if (!context) {
    throw new Error('useEventContext must be used within EventProvider')
  }
  return context
}