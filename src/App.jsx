import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import EventManagement from './components/EventManagement'
import VendorManagement from './components/VendorManagement'
import VenueBooking from './components/VenueBooking'
import AttendeeTracking from './components/AttendeeTracking'
import TaskManagement from './components/TaskManagement'
import BudgetingReporting from './components/BudgetingReporting'
import { EventProvider } from './context/EventContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'events':
        return <EventManagement />
      case 'vendors':
        return <VendorManagement />
      case 'venues':
        return <VenueBooking />
      case 'attendees':
        return <AttendeeTracking />
      case 'tasks':
        return <TaskManagement />
      case 'budget':
        return <BudgetingReporting />
      default:
        return <Dashboard />
    }
  }

  return (
    <EventProvider>
      <div className="min-h-screen bg-background">
        <AppShell currentView={currentView} setCurrentView={setCurrentView}>
          {renderCurrentView()}
        </AppShell>
      </div>
    </EventProvider>
  )
}

export default App