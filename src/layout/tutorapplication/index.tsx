import React, { ReactNode, FC, useState, useEffect } from "react";
import { useRouter } from "next/router";
import clsx from "clsx";

import styles from "./index.module.scss";

interface LayoutProps {
  children: ReactNode;
}

const TutorApplicationLayout: FC<LayoutProps> = ({ children }) => {
  const steps = [
    {
      path: "/tutor-application/general-information",
      label: "General Information",
    },
    {
      path: "/tutor-application/tutoring-experience",
      label: "Tutoring Experience",
    },
    {
      path: "/tutor-application/subjects",
      label: "Subjects",
    },
    {
      path: "/tutor-application/profile",
      label: "Profile",
    },
  ];
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  useEffect(() => {
    steps.map((item, index) => {
      if (router.pathname === item.path) setCurrentStep(index + 1);
    });
  }, [router.pathname]);
  return (
    <div className={styles.tutor_application_page}>
      <div className={styles.page_inner}>
        <div className={styles.step_progress_wrap}>
          {steps.map((item, index) => (
            <div className={styles.step} key={index}>
              <label className={styles.progress_label}>
                {index + 1}
                <span>.{item.label}</span>
              </label>
              <div
                className={clsx(styles.progess_bar, {
                  [styles.selected]: index < currentStep,
                })}
              ></div>
            </div>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
};

export default TutorApplicationLayout;
