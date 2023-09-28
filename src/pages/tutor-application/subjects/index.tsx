import React from "react";

import TutorApplicationLayout from "@/layout/tutorapplication";
import SubjectSection from "@/components/composed/TutorApplication/SubjectsSection";

const SubjectPage = ({ scrollToTop }) => {
  return (
    <TutorApplicationLayout>
      <SubjectSection scrollToTop={scrollToTop} />
    </TutorApplicationLayout>
  );
};

export default SubjectPage;
