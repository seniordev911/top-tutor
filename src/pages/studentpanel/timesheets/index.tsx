import React from "react";

import TutorPanelLayout from "@/layout/tutorpanel";
import TimeSheetsSection from "@/components/composed/StudentPanel/TimesheetsSection";
const TimesheetsPage = () => {
  return (
    <TutorPanelLayout>
      <TimeSheetsSection />
    </TutorPanelLayout>
  );
};

export default TimesheetsPage;
