import React, { useState } from 'react'
import { useEventContext } from '../context/EventContext'
import VendorProfile from './VendorProfile'
import { Plus, Search, Star, Phone, Mail, FileText } from 'lucide-react'

export default function VendorManagement() {
  const { state, dispatch } = useEventContext()
  const { vendors } = state
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterService, setFilterService] = useState('all')

  const serviceTypes = [...new Set(vendors.map(vendor => vendor.serviceType))]

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.serviceType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterService === 'all' || vendor.serviceType === filterService
    return matchesSearch && matchesFilter
  })

  const handleCreateVendor = (vendorData) => {
    const newVendor = {
      id: Date.now(),
      ...vendorData,
      rating: 0,
      eventIds: []
    }
    dispatch({ type: 'ADD_VENDOR', payload: newVendor })
    setShowCreateForm(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Vendor Management</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your trusted network of event service providers</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Vendor</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendors by name or service type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <select
            value={filterService}
            onChange={(e) => setFilterService(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Services</option>
            {serviceTypes.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Vendors Grid */}
      {filteredVendors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map((vendor) => (
            <VendorProfile key={vendor.id} vendor={vendor} />
          ))}
        </div>
      ) : (
        <div className="card p-8 text-center text-gray-500">
          <Star className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No vendors found</p>
          <p className="text-sm">Try adjusting your search or add a new vendor</p>
        </div>
      )}

      {/* Create Vendor Modal */}
      {showCreateForm && (
        <CreateVendorModal
          onClose={() => setShowCreateForm(false)}
          onSave={handleCreateVendor}
        />
      )}
    </div>
  )
}

function CreateVendorModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    serviceType: '',
    contract: 'Pending'
  })

  const serviceTypes = [
    'Catering', 'Photography', 'Entertainment', 'Decoration', 'Security', 
    'Transportation', 'Audio/Visual', 'Flowers', 'Lighting', 'Other'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="relative card p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Vendor</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vendor Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
            <select
              required
              value={formData.serviceType}
              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Select service type</option>
              {serviceTypes.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contract Status</label>
            <select
              value={formData.contract}
              onChange={(e) => setFormData({ ...formData, contract: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="Pending">Pending</option>
              <option value="Signed">Signed</option>
              <option value="Expired">Expired</option>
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
              Add Vendor
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}