import React from 'react';

const AccountSettings = () => {
  // Placeholder user data
  const user = {
    name: 'Marry Doe',
    email: 'Marry@Gmail.Com',
    profilePic: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D',
    bio: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.'
  };

  return (
    <div className="app-container account-settings-container">
      <h1>Account Settings</h1>
      <div className="profile-header">
        <div className="profile-pic-container">
          <img src={user.profilePic} alt="Profile" className="profile-pic" />
          <div className="camera-icon">📷</div>
        </div>
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      </div>
      <div className="profile-bio">
        <p>{user.bio}</p>
      </div>
    </div>
  );
};

export default AccountSettings;