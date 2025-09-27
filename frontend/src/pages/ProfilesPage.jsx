import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Plus } from 'lucide-react';
import { profiles } from '../data/mockData';

const ProfilesPage = () => {
  const navigate = useNavigate();
  const [isManaging, setIsManaging] = useState(false);

  const handleProfileSelect = (profile) => {
    if (!isManaging) {
      // Select profile and go to home
      console.log('Selected profile:', profile.name);
      navigate('/');
    }
  };

  const handleAddProfile = () => {
    console.log('Add new profile');
    // In a real app, this would open a form modal
  };

  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center px-4">
      {/* Netflix Logo */}
      <div className="mb-12">
        <h1 className="text-red-600 text-4xl font-bold">NETFLIX</h1>
      </div>

      {/* Main Content */}
      <div className="text-center max-w-6xl w-full">
        <h1 className="text-white text-4xl md:text-5xl font-normal mb-8">
          {isManaging ? 'Manage Profiles' : 'Who\'s watching?'}
        </h1>

        {/* Profiles Grid */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="relative group cursor-pointer"
              onClick={() => handleProfileSelect(profile)}
            >
              {/* Profile Avatar */}
              <div className="relative mb-4">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover group-hover:border-4 group-hover:border-white transition-all duration-200"
                />
                
                {/* Edit Icon (when managing) */}
                {isManaging && (
                  <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit2 className="w-8 h-8 text-white" />
                  </div>
                )}
                
                {/* Kids Badge */}
                {profile.isKid && (
                  <div className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                    KIDS
                  </div>
                )}
              </div>

              {/* Profile Name */}
              <h2 className="text-white text-lg md:text-xl font-normal group-hover:text-gray-300 transition-colors">
                {profile.name}
              </h2>
            </div>
          ))}
          
          {/* Add Profile Button */}
          {isManaging && profiles.length < 5 && (
            <div
              className="cursor-pointer group"
              onClick={handleAddProfile}
            >
              <div className="w-32 h-32 md:w-40 md:h-40 bg-gray-800 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gray-700 transition-colors">
                <Plus className="w-12 h-12 text-gray-400 group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-gray-400 text-lg md:text-xl font-normal group-hover:text-white transition-colors">
                Add Profile
              </h2>
            </div>
          )}
        </div>

        {/* Manage Profiles Button */}
        <div className="text-center">
          <button
            onClick={() => setIsManaging(!isManaging)}
            className="text-gray-400 text-lg font-normal border border-gray-400 px-8 py-2 hover:text-white hover:border-white transition-colors"
          >
            {isManaging ? 'Done' : 'Manage Profiles'}
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 text-center">
        <p className="text-gray-500 text-sm">
          {isManaging ? 'Edit profiles or add a new one.' : 'Choose a profile to continue watching.'}
        </p>
      </div>
    </div>
  );
};

export default ProfilesPage;