import React from 'react';

const ProfileCard = ({ image, name, jobTitle, bio, age }) => {
  return (
    <div className="profile-card">
      {/* Add your code here to display the profile information */}
      <img src={image} alt="employee 1"/>
      <h1>{name}</h1>
      <p>Job Title: {jobTitle}</p>
      <p>Bio: {bio}</p>
      <p>Age: {age}</p>
    </div>
  );
};

export default ProfileCard;

