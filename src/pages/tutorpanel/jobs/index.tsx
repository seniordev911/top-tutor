import React from "react";

import JobsSection from "@/components/composed/TutorPanel/JobsSection";
import TutorPanelLayout from "@/layout/tutorpanel";

const JobsPage = () => {
  return (
    <TutorPanelLayout>
      <JobsSection />
    </TutorPanelLayout>
  );
};

export default JobsPage;
