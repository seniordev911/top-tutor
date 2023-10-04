import React, { ReactNode, FC } from "react";

import styles from "./index.module.scss";

import TutorPanelProvider from "@/context/TutorPanelContext";
import Sidebar from "@/components/navigation/Tutorpanel/Sidebar";
import TutorpanelHeader from "@/components/navigation/Tutorpanel/TutorpanelHeader";

interface LayoutProps {
  children: ReactNode;
}

const TutorPanelLayout: FC<LayoutProps> = ({ children }) => {
  return (
    <TutorPanelProvider>
      <div className={styles.tutorpanel_layout}>
        <Sidebar />
        <div className={styles.main}>
          <TutorpanelHeader />
          {children}
        </div>
      </div>
    </TutorPanelProvider>
  );
};

export default TutorPanelLayout;
