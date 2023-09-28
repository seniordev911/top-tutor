import React from "react";

import TutorApplicationLayout from "@/layout/tutorapplication";
import ProfileSection from "@/components/composed/TutorApplication/ProfileSection";

const ProfilePage = ({ scrollToTop }) => {
  return (
    <TutorApplicationLayout>
      <ProfileSection scrollToTop={scrollToTop} />
    </TutorApplicationLayout>
  );
};

export default ProfilePage;
