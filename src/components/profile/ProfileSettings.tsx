import React from 'react';
import { useAuth } from '../../context/AuthContext';

export function ProfileSettings() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Profile Settings</h3>
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Profile Picture</label>
          <div className="mt-2 flex items-center">
            <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
              {user?.name.charAt(0)}
            </div>
            <button
              type="button"
              className="ml-4 bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Change
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            defaultValue={user?.name}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            defaultValue={user?.email}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Account Type</label>
          <input
            type="text"
            value={user?.userType === 'postal' ? 'Postal User' : '3rd Party Service Provider'}
            disabled
            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm"
          />
        </div>

        <div className="pt-5">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}