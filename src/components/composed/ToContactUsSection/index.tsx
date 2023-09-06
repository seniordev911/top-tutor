import React, { FC, useContext } from "react";
import Image from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

import { AppContext, AppContextType } from "@/context/AppContext";
import BackImage from "@/assets/images/nearme-back.png";

interface IToContactUsSection {
  title: string;
  page?: string;
}

const ToContactUsSection: FC<IToContactUsSection> = ({ title, page }) => {
  const { setContactTutorModalOpened } = useContext(
    AppContext
  ) as AppContextType;
  return (
    <div className={styles.to_contact_us_section}>
      <div className={styles.section_inner}>
        <div className={clsx(styles.left, { [styles.both]: page === "both" })}>
          <h2>{title}</h2>
          <div className={styles.button_group}>
            <button onClick={() => setContactTutorModalOpened(true)}>
              Contact Tutors
            </button>
            <button>+1-888-819-4833</button>
          </div>
        </div>
        <div className={styles.right}>
          <Image src={BackImage} alt="back" />
        </div>
      </div>
    </div>
  );
};

export default ToContactUsSection;
