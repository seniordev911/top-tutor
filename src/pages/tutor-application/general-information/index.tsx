import React from "react";

import TutorApplicationLayout from "@/layout/tutorapplication";
import GeneralInformationSection from "@/components/composed/TutorApplication/GeneralInformationSection";

const GeneralInformationPage = ({ scrollToTop }) => {
  return (
    <TutorApplicationLayout>
      <GeneralInformationSection scrollToTop={scrollToTop} />
    </TutorApplicationLayout>
  );
};

export default GeneralInformationPage;
