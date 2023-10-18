import React, { useState, useEffect, ReactNode, FC } from "react";
import { useRouter } from "next/router";

import styles from "./index.module.scss";

import TutorPanelProvider from "@/context/TutorPanelContext";
import Sidebar from "@/components/navigation/Tutorpanel/Sidebar";
import TutorpanelHeader from "@/components/navigation/Tutorpanel/TutorpanelHeader";

interface LayoutProps {
  children: ReactNode;
}

const TutorPanelLayout: FC<LayoutProps> = ({ children }) => {
  const router = useRouter();
  const [isLogined, setIsLogined] = useState(false);
  useEffect(() => {
    const studentRegisterToken = sessionStorage.getItem(
      "toptier-student-token"
    );
    const tutorRegisterToken = sessionStorage.getItem("toptier-tutor-token");
    const tutorToken = localStorage.getItem("toptier-tutor-token");
    const studentToken = localStorage.getItem("toptier-student-token");
    if (router.pathname.includes("tutorpanel")) {
      if (!tutorRegisterToken && !tutorToken) {
        router.replace("/login");
      } else {
        setIsLogined(true);
      }
    } else if (router.pathname.includes("studentpanel")) {
      if (!studentRegisterToken && !studentToken) {
        router.replace("/login");
      } else {
        setIsLogined(true);
      }
    }
  }, []);
  return (
    <>
      {isLogined ? (
        <TutorPanelProvider>
          <div className={styles.tutorpanel_layout}>
            <Sidebar />
            <div className={styles.main}>
              <TutorpanelHeader />
              {children}
            </div>
          </div>
        </TutorPanelProvider>
      ) : (
        <>Loading...</>
      )}
    </>
  );
};

export default TutorPanelLayout;
