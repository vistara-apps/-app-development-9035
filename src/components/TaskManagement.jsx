import React, { useState } from 'react'
import { useEventContext } from '../context/EventContext'
import TaskItem from './TaskItem'
import { Plus, Search, Filter, CheckSquare } from 'lucide-react'

export default function TaskManagement() {
  const { state, dispatch } = useEventContext()
  const { tasks, events } = state
  const [searchTerm, setSearchTerm] = useState('')
  const [filterEvent, setFilterEvent] = useState('all')
  const [showCreateForm, setShowCreateForm] = useState(false)

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.assignee.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesEvent = filterEvent === 'all' || task.eventId === parseInt(filterEvent)
    return matchesSearch && matchesEvent
  })

  const tasksByStatus = {
    pending: filteredTasks.filter(task => task.status === 'pending'),
    'in-progress': filteredTasks.filter(task => task.status === 'in-progress'),
    completed: filteredTasks.filter(task => task.status === 'completed')
  }

  const handleCreateTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      eventId: parseInt(taskData.eventId)
    }
    dispatch({ type: 'ADD_TASK', payload: newTask })
    setShowCreateForm(false)
  }

  const handleUpdateTask = (taskId, updates) => {
    const task = tasks.find(t => t.id === taskId)
    if (task) {
      dispatch({
        type: 'UPDATE_TASK',
        payload: { ...task, ...updates }
      })
    }
  }

  const handleDeleteTask = (taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId })
  }

  const getEventName = (eventId) => {
    const event = events.find(e => e.id === eventId)
    return event ? event.name : 'Unknown Event'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Task Management</h1>
          <p className="mt-1 text-sm text-gray-500">Organize and track all event planning activities</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Task</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks by name, description, or assignee..."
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
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <KanbanColumn
          title="To Do"
          status="pending"
          tasks={tasksByStatus.pending}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
          getEventName={getEventName}
          color="border-warning"
        />
        <KanbanColumn
          title="In Progress"
          status="in-progress"
          tasks={tasksByStatus['in-progress']}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
          getEventName={getEventName}
          color="border-primary"
        />
        <KanbanColumn
          title="Completed"
          status="completed"
          tasks={tasksByStatus.completed}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
          getEventName={getEventName}
          color="border-success"
        />
      </div>

      {/* Create Task Modal */}
      {showCreateForm && (
        <CreateTaskModal
          events={events}
          onClose={() => setShowCreateForm(false)}
          onSave={handleCreateTask}
        />
      )}
    </div>
  )
}

function KanbanColumn({ title, status, tasks, onUpdateTask, onDeleteTask, getEventName, color }) {
  const handleDrop = (e) => {
    e.preventDefault()
    const taskId = parseInt(e.dataTransfer.getData('text/plain'))
    onUpdateTask(taskId, { status })
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  return (
    <div 
      className={`card p-4 border-t-4 ${color} min-h-[400px]`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
          {tasks.length}
        </span>
      </div>
      
      <div className="space-y-3">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              eventName={getEventName(task.eventId)}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-400">
            <CheckSquare className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">No {title.toLowerCase()} tasks</p>
          </div>
        )}
      </div>
    </div>
  )
}

function CreateTaskModal({ events, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    dueDate: '',
    assignee: '',
    eventId: '',
    status: 'pending'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="relative card p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Task</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Task Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              rows="3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <input
              type="date"
              required
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
            <input
              type="text"
              required
              value={formData.assignee}
              onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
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
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}