import React from 'react'
import { Calendar, User, MoreVertical, Trash2 } from 'lucide-react'
import { format, isPast, isToday } from 'date-fns'

export default function TaskItem({ task, eventName, onUpdate, onDelete, variant = 'default' }) {
  const dueDate = new Date(task.dueDate)
  const isOverdue = isPast(dueDate) && !isToday(dueDate) && task.status !== 'completed'
  const isDueToday = isToday(dueDate)

  const getStatusColor = () => {
    switch (task.status) {
      case 'completed': return 'border-success bg-success/5'
      case 'in-progress': return 'border-primary bg-primary/5'
      case 'pending': return 'border-warning bg-warning/5'
      default: return 'border-gray-200 bg-white'
    }
  }

  const getPriorityIndicator = () => {
    if (isOverdue) return 'border-l-4 border-l-error'
    if (isDueToday) return 'border-l-4 border-l-warning'
    return ''
  }

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id.toString())
  }

  const handleStatusChange = (newStatus) => {
    onUpdate(task.id, { status: newStatus })
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`card p-3 cursor-move hover:shadow-popover transition-shadow duration-base ${getStatusColor()} ${getPriorityIndicator()}`}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{task.name}</h4>
        <div className="flex items-center space-x-1">
          <select
            value={task.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="text-xs border-none bg-transparent focus:ring-0 text-gray-600"
            onClick={(e) => e.stopPropagation()}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(task.id)
            }}
            className="p-1 text-gray-400 hover:text-error rounded"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>
      
      <p className="text-xs text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      
      <div className="space-y-2">
        <div className="flex items-center text-xs text-gray-500">
          <Calendar className="w-3 h-3 mr-1" />
          <span className={isOverdue ? 'text-error font-medium' : isDueToday ? 'text-warning font-medium' : ''}>
            {format(dueDate, 'MMM dd, yyyy')}
          </span>
          {isOverdue && <span className="ml-1 text-error">(Overdue)</span>}
          {isDueToday && <span className="ml-1 text-warning">(Due Today)</span>}
        </div>
        
        <div className="flex items-center text-xs text-gray-500">
          <User className="w-3 h-3 mr-1" />
          <span>{task.assignee}</span>
        </div>
        
        <div className="text-xs text-gray-500">
          <span className="font-medium">Event:</span> {eventName}
        </div>
      </div>
      
      {task.status === 'completed' && (
        <div className="mt-2 pt-2 border-t border-gray-200">
          <span className="text-xs text-success font-medium">✓ Completed</span>
        </div>
      )}
    </div>
  )
}