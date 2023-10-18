import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";

import BackgroundImage from "@/assets/images/becometutor/background.png";
import MarkImage from "@/assets/images/becometutor/mark.png";
import MarkMobileImage from "@/assets/images/becometutor/mobile-mark.png";

const TopBecomeSection = () => {
  const router = useRouter();
  return (
    <div className={styles.top_become_section}>
      <div className={styles.section_inner}>
        <div className={styles.left}>
          <h1>Become A Tutors </h1>
          <p>
            We Join Top Tier’s nationwide community of elite tutors. We are
            always searching for those with the right experience, talent, and
            devotion to carry forward our premier standards of education. We
            believe in the power of personalized, one-on-one instruction to
            change the lives of students everywhere, and we want your help to do
            it.
          </p>
          <Button
            onClick={() =>
              router.push("/tutor-application/general-information")
            }
          >
            Start Tutoring Today
          </Button>
          <div className={styles.image_wrap}>
            <Image src={MarkImage} />
          </div>
          <div className={styles.mobile_image_wrap}>
            <Image src={MarkMobileImage} />
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.back_image}>
            <Image src={BackgroundImage} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBecomeSection;
