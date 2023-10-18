import React from "react";

import ProfileSection from "@/components/composed/TutorPanel/ProfileSection";
import TutorPanelLayout from "@/layout/tutorpanel";

const ProfilePage = () => {
  return (
    <div>
      <TutorPanelLayout>
        <ProfileSection />
      </TutorPanelLayout>
    </div>
  );
};

export default ProfilePage;
