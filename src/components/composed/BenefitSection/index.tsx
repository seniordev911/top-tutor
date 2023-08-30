import React from "react";
import Image from "next/image";

import styles from "./index.module.scss";

import BackImage from "@/assets/images/home/benefit.png";
import BackMobileImage from "@/assets/images/home/benefit-mobile.png";

const BenefitSection = () => {
  return (
    <div className={styles.benefit_section}>
      <div className={styles.section_inner}>
        <div className={styles.left}>
          <h2>The benefits of in-person tutoring</h2>
          <div className={styles.back_mobile_image}>
            <Image src={BackMobileImage} alt="benefits" />
          </div>
          <p>
            In-person tutoring comes with clear advantages. First, it offers
            immediate feedback, meaning students get answers on the spot. This
            direct interaction also helps build a stronger connection and trust
            between the tutor and student. The hands-on approach means tutors
            can use tools and objects to make lessons engaging and clear. Plus,
            being face-to-face allows tutors to see when students are confused
            or need a change of pace, without waiting for them to speak up. On
            top of all that, regular in-person meetings encourage good habits
            like punctuality and discipline. In a nutshell, in-person sessions
            make learning more direct, interactive, and effective.
          </p>
        </div>
        <div className={styles.right}>
          <div className={styles.backImage}>
            <Image src={BackImage} alt="benefits" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitSection;
