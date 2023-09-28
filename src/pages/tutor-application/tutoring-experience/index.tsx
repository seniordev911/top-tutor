import React from "react";

import TutorApplicationLayout from "@/layout/tutorapplication";

import ExperienceSection from "@/components/composed/TutorApplication/ExperienceSection";

const ExperiencePage = ({ scrollToTop }) => {
  return (
    <TutorApplicationLayout>
      <ExperienceSection scrollToTop={scrollToTop} />
    </TutorApplicationLayout>
  );
};

export default ExperiencePage;
