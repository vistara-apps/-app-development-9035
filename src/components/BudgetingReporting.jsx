import React, { useState } from 'react'
import { useEventContext } from '../context/EventContext'
import { DollarSign, TrendingUp, TrendingDown, AlertCircle, PieChart, Download } from 'lucide-react'

export default function BudgetingReporting() {
  const { state } = useEventContext()
  const { events, budgets } = state
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || null)

  const selectedEvent = events.find(event => event.id === selectedEventId)
  const selectedBudget = budgets.find(budget => budget.eventId === selectedEventId)

  const totalBudget = selectedBudget?.totalBudget || 0
  const totalSpent = selectedBudget?.categories.reduce((sum, cat) => sum + cat.spent, 0) || 0
  const totalAllocated = selectedBudget?.categories.reduce((sum, cat) => sum + cat.allocated, 0) || 0
  const remaining = totalBudget - totalSpent
  const utilizationRate = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

  const overBudgetCategories = selectedBudget?.categories.filter(cat => cat.spent > cat.allocated) || []
  const underBudgetCategories = selectedBudget?.categories.filter(cat => cat.spent < cat.allocated) || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Budget & Reporting</h1>
          <p className="mt-1 text-sm text-gray-500">Track expenses and monitor financial performance</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Event Selector */}
      <div className="card p-4">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Select Event:</label>
          <select
            value={selectedEventId || ''}
            onChange={(e) => setSelectedEventId(parseInt(e.target.value))}
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {events.map((event) => (
              <option key={event.id} value={event.id}>{event.name}</option>
            ))}
          </select>
        </div>
      </div>

      {selectedEvent && selectedBudget ? (
        <>
          {/* Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6">
              <div className="flex items-center">
                <DollarSign className="w-8 h-8 text-primary" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Total Budget</p>
                  <p className="text-xl font-semibold text-gray-900">${totalBudget.toLocaleString()}</p>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center">
                <TrendingDown className="w-8 h-8 text-error" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Total Spent</p>
                  <p className="text-xl font-semibold text-gray-900">${totalSpent.toLocaleString()}</p>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center">
                <TrendingUp className="w-8 h-8 text-success" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Remaining</p>
                  <p className="text-xl font-semibold text-gray-900">${remaining.toLocaleString()}</p>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center">
                <PieChart className="w-8 h-8 text-warning" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Utilization</p>
                  <p className="text-xl font-semibold text-gray-900">{utilizationRate.toFixed(1)}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Budget Progress */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Progress</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>Overall Progress</span>
                <span>{utilizationRate.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${utilizationRate > 100 ? 'bg-error' : utilizationRate > 80 ? 'bg-warning' : 'bg-success'}`}
                  style={{ width: `${Math.min(utilizationRate, 100)}%` }}
                ></div>
              </div>
              {utilizationRate > 90 && (
                <div className="flex items-center text-sm text-warning">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  <span>Approaching budget limit</span>
                </div>
              )}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Breakdown</h3>
              <div className="space-y-4">
                {selectedBudget.categories.map((category, index) => {
                  const categoryUtilization = category.allocated > 0 ? (category.spent / category.allocated) * 100 : 0
                  const isOverBudget = category.spent > category.allocated
                  
                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{category.name}</span>
                        <span className="text-sm text-gray-600">
                          ${category.spent.toLocaleString()} / ${category.allocated.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${isOverBudget ? 'bg-error' : categoryUtilization > 80 ? 'bg-warning' : 'bg-success'}`}
                          style={{ width: `${Math.min(categoryUtilization, 100)}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{categoryUtilization.toFixed(1)}% used</span>
                        {isOverBudget && (
                          <span className="text-error font-medium">
                            ${(category.spent - category.allocated).toLocaleString()} over
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Alerts and Recommendations */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Alerts</h3>
              <div className="space-y-4">
                {overBudgetCategories.length > 0 && (
                  <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
                    <div className="flex items-center mb-2">
                      <AlertCircle className="w-5 h-5 text-error mr-2" />
                      <span className="font-medium text-error">Over Budget Categories</span>
                    </div>
                    <ul className="space-y-1">
                      {overBudgetCategories.map((category, index) => (
                        <li key={index} className="text-sm text-gray-700">
                          {category.name}: ${(category.spent - category.allocated).toLocaleString()} over
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {utilizationRate > 90 && utilizationRate <= 100 && (
                  <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                    <div className="flex items-center mb-2">
                      <AlertCircle className="w-5 h-5 text-warning mr-2" />
                      <span className="font-medium text-warning">Budget Warning</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      You've used {utilizationRate.toFixed(1)}% of your total budget. Consider monitoring remaining expenses carefully.
                    </p>
                  </div>
                )}

                {underBudgetCategories.length > 0 && utilizationRate < 70 && (
                  <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                    <div className="flex items-center mb-2">
                      <TrendingUp className="w-5 h-5 text-success mr-2" />
                      <span className="font-medium text-success">Budget Optimization</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      You have room in your budget. Consider reallocating funds from underutilized categories.
                    </p>
                  </div>
                )}

                {overBudgetCategories.length === 0 && utilizationRate <= 90 && (
                  <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                    <div className="flex items-center mb-2">
                      <TrendingUp className="w-5 h-5 text-success mr-2" />
                      <span className="font-medium text-success">On Track</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      Your budget is on track! No major concerns at this time.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Spending Timeline */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">${totalAllocated.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Allocated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-error">${totalSpent.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Spent</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">${(totalAllocated - totalSpent).toLocaleString()}</div>
                <div className="text-sm text-gray-600">Allocated Remaining</div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="card p-8 text-center text-gray-500">
          <DollarSign className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No budget data available for this event</p>
          <p className="text-sm">Create a budget to start tracking expenses</p>
        </div>
      )}
    </div>
  )
}