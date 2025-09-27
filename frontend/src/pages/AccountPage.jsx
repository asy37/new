import React, { useState } from 'react';
import Header from '../components/Header';
import { User, CreditCard, Bell, Shield, Monitor, Download, HelpCircle } from 'lucide-react';

const AccountPage = () => {
  const [activeSection, setActiveSection] = useState('profile');

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'plan', label: 'Plan Details', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'devices', label: 'Manage Devices', icon: Monitor },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'help', label: 'Help Center', icon: HelpCircle }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className="text-white text-2xl font-semibold">Profile Settings</h2>
            <div className="bg-gray-900 p-6 rounded-lg space-y-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  value="user@netflix.com" 
                  className="w-full bg-gray-800 text-white p-3 rounded border border-gray-600 focus:outline-none focus:border-gray-400"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Phone</label>
                <input 
                  type="tel" 
                  placeholder="Add phone number" 
                  className="w-full bg-gray-800 text-white p-3 rounded border border-gray-600 focus:outline-none focus:border-gray-400"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Language</label>
                <select className="w-full bg-gray-800 text-white p-3 rounded border border-gray-600 focus:outline-none focus:border-gray-400">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>
              <button className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        );
      
      case 'plan':
        return (
          <div className="space-y-6">
            <h2 className="text-white text-2xl font-semibold">Plan Details</h2>
            <div className="bg-gray-900 p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white text-lg font-semibold">Premium Plan</h3>
                  <p className="text-gray-400">4K + HDR, 4 screens</p>
                </div>
                <div className="text-right">
                  <div className="text-white text-2xl font-bold">$15.49</div>
                  <div className="text-gray-400 text-sm">per month</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Next billing date</span>
                  <span>January 15, 2025</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Payment method</span>
                  <span>•••• 1234</span>
                </div>
              </div>
              <div className="mt-6 flex space-x-4">
                <button className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition-colors">
                  Change Plan
                </button>
                <button className="border border-gray-600 text-white px-6 py-2 rounded hover:border-gray-400 transition-colors">
                  Cancel Membership
                </button>
              </div>
            </div>
          </div>
        );
      
      case 'notifications':
        return (
          <div className="space-y-6">
            <h2 className="text-white text-2xl font-semibold">Notification Settings</h2>
            <div className="bg-gray-900 p-6 rounded-lg space-y-4">
              {[
                'Email notifications for new releases',
                'Push notifications for recommendations', 
                'SMS notifications for account activity',
                'Marketing emails and offers'
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-white">{item}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={index < 2} />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="space-y-6">
            <h2 className="text-white text-2xl font-semibold">Coming Soon</h2>
            <div className="bg-gray-900 p-6 rounded-lg">
              <p className="text-gray-400">This section is currently under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      <div className="pt-24 px-4 md:px-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-white text-3xl font-bold mb-8">Account Settings</h1>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeSection === item.id
                          ? 'bg-red-600 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            
            {/* Main Content */}
            <div className="lg:w-3/4">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Spacing */}
      <div className="h-32" />
    </div>
  );
};

export default AccountPage;