import React from "react";
import Image from "next/image";

import styles from "./index.module.scss";

import CompleteImage from "@/assets/images/tutor-application/complete.png";

const CompletePage = () => {
  return (
    <div className={styles.complete_page}>
      <div className={styles.page_inner}>
        <Image src={CompleteImage} />
        <h2>All Done!</h2>
        <p>
          Thank you for setting up your profile. We have received your
          application, and approval is expected within one day. Please remain
          with us during this short wait.
        </p>
      </div>
    </div>
  );
};

export default CompletePage;
