import React, { FC, ReactNode, useState } from "react";
import Image from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

import LocationIcon from "@/assets/images/welcome/location.svg";
import bookIcon from "@/assets/images/welcome/book.svg";
import WelcomeImage from "@/assets/images/welcome/welcome-back.png";
import WelcomeMobileImag from "@/assets/images/welcome/welcome-back-mobile.png";

interface IWelccomeSection {
  title: string;
  description: ReactNode;
  pageType?: string;
}

const WelcomeSection: FC<IWelccomeSection> = ({
  title,
  description,
  pageType,
}) => {
  return (
    <div className={styles.welcome_section}>
      <div className={styles.section_inner}>
        <div
          className={clsx(styles.left, {
            [styles.test_page]: pageType === "test",
            [styles.subject_page]: pageType === "subject",
            [styles.city_page]: pageType === "city",
            [styles.both]: pageType === "both",
          })}
        >
          <h1>{title}</h1>
          {description}
          <div className={styles.finding_tutor}>
            <Image src={bookIcon} alt="subject" />
            <input />
            <div className={styles.between}></div>
            <Image src={LocationIcon} alt="location" />
            <input placeholder="Zip Code" />
            <button>Find A Tutor</button>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.welcome_image}>
            <Image src={WelcomeImage} alt="welcome" />
          </div>
          <div className={styles.welcome_mobile_image}>
            <Image src={WelcomeMobileImag} alt="welcome" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;
