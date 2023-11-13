import React from "react";
import Image from "next/image";

import styles from "./index.module.scss";

import CompleteImage from "@/assets/images/tutor-application/complete.png";

const CompletePage = () => {
  return (
    <div className={styles.complete_page}>
      <div className={styles.page_inner}>
        <Image src={CompleteImage} />
        <h2>Keep The All Done!</h2>
        <p>
          Your application was successfully submitted. Typically approvals take
          12-48 hours. If approved, you will receive an email with the next
          steps!
        </p>
      </div>
    </div>
  );
};

export default CompletePage;
