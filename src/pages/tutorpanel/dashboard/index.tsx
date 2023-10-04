import DashboardSection from "@/components/composed/TutorPanel/DashboardSection";
import TutorPanelLayout from "@/layout/tutorpanel";
import React from "react";

const DashBoardPage = () => {
  return (
    <div>
      <TutorPanelLayout>
        <DashboardSection />
      </TutorPanelLayout>
    </div>
  );
};

export default DashBoardPage;
