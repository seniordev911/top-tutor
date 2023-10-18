import React from "react";

import styles from "./index.module.scss";

import TopBecomeSection from "@/components/composed/BecomeTutor/TopBecomeSection";
import ToContactUsSection from "@/components/composed/ToContactUsSection";
import LeadNextGenerationSection from "@/components/composed/BecomeTutor/LeadNextGenerationSection";
import TotalUserInfoSection from "@/components/composed/BecomeTutor/TotalUserInfoSection";
import RightWithYouSection from "@/components/composed/BecomeTutor/RightWithYouSection";

const BecomeTutorPage = () => {
  return (
    <div className={styles.become_tutor_page}>
      <TopBecomeSection />
      <LeadNextGenerationSection />
      <TotalUserInfoSection />
      <RightWithYouSection />
      <ToContactUsSection
        title="Become a Top Tier Tutor Today"
        page="become-tutor"
      />
    </div>
  );
};

export default BecomeTutorPage;
