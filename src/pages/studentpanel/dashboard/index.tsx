import React from "react";

import TutorPanelLayout from "@/layout/tutorpanel";
import DashboardSection from "@/components/composed/StudentPanel/DashboardSection";

const DashboardPage = () => {
  return (
    <TutorPanelLayout>
      <DashboardSection />
    </TutorPanelLayout>
  );
};

export default DashboardPage;
