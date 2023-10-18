import React from "react";

import EditProfileSection from "@/components/composed/TutorPanel/EditProfileSection";
import TutorPanelLayout from "@/layout/tutorpanel";

const EditProfilePage = () => {
  return (
    <div>
      <TutorPanelLayout>
        <EditProfileSection />
      </TutorPanelLayout>
    </div>
  );
};

export default EditProfilePage;
