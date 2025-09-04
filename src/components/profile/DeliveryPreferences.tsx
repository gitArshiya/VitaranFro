import React from 'react';

export function DeliveryPreferences() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Delivery Preferences</h3>
      
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-4">Default Delivery Address</h4>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Street Address</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">State</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">ZIP Code</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Country</label>
              <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                <option>United States</option>
                <option>Canada</option>
                <option>Mexico</option>
              </select>
            </div>
          </div>
        </form>
      </div>

      <div className="pt-6">
        <h4 className="text-sm font-medium text-gray-900 mb-4">Delivery Options</h4>
        <div className="space-y-4">
          <div className="flex items-center">
            <input
              type="radio"
              name="delivery-option"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              defaultChecked
            />
            <label className="ml-3">
              <span className="block text-sm font-medium text-gray-900">Standard Delivery</span>
              <span className="block text-sm text-gray-500">2-3 business days</span>
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              name="delivery-option"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500"
            />
            <label className="ml-3">
              <span className="block text-sm font-medium text-gray-900">Express Delivery</span>
              <span className="block text-sm text-gray-500">1 business day</span>
            </label>
          </div>
        </div>
      </div>

      <div className="pt-5">
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
}