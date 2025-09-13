import React from 'react'
import { Star, Mail, Phone, FileText, Calendar } from 'lucide-react'

export default function VendorProfile({ vendor, variant = 'default' }) {
  const getContractStatusColor = () => {
    switch (vendor.contract) {
      case 'Signed': return 'bg-success text-white'
      case 'Pending': return 'bg-warning text-white'
      case 'Expired': return 'bg-error text-white'
      default: return 'bg-gray-300 text-gray-700'
    }
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  const isCompact = variant === 'compact'

  return (
    <div className="card p-4 hover:shadow-popover transition-shadow duration-base">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{vendor.name}</h3>
          <p className="text-sm text-gray-600">{vendor.serviceType}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getContractStatusColor()}`}>
          {vendor.contract}
        </span>
      </div>

      {!isCompact && (
        <>
          <div className="flex items-center mb-3">
            <div className="flex items-center space-x-1 mr-2">
              {renderStars(vendor.rating)}
            </div>
            <span className="text-sm text-gray-600">
              {vendor.rating > 0 ? vendor.rating.toFixed(1) : 'No rating'}
            </span>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <Mail className="w-4 h-4 mr-2" />
              <span className="truncate">{vendor.contact}</span>
            </div>
            {vendor.eventIds && vendor.eventIds.length > 0 && (
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{vendor.eventIds.length} events</span>
              </div>
            )}
          </div>
        </>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-500 hover:text-primary rounded-md hover:bg-gray-100">
            <Mail className="w-4 h-4" />
          </button>
          <button className="p-2 text-gray-500 hover:text-primary rounded-md hover:bg-gray-100">
            <Phone className="w-4 h-4" />
          </button>
          <button className="p-2 text-gray-500 hover:text-primary rounded-md hover:bg-gray-100">
            <FileText className="w-4 h-4" />
          </button>
        </div>
        
        <button className="text-primary hover:text-primary/80 text-sm font-medium">
          View Profile
        </button>
      </div>
    </div>
  )
}