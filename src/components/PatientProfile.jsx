import React from 'react';

const PatientProfile = ({ data, user }) => {
  return (
    <div className="patient-profile">
      <h1>ملفي الصحي</h1>
      <div className="profile-card">
        <h2>{user.name}</h2>
        <p>النقاط: {user.points}</p>
        <p>هذه صفحة الملف الصحي للمريض</p>
      </div>
    </div>
  );
};

export default PatientProfile;

