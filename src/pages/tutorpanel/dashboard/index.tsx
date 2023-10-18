import React, { useEffect, useState } from "react";

import DashboardSection from "@/components/composed/TutorPanel/DashboardSection";
import TutorPanelLayout from "@/layout/tutorpanel";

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
