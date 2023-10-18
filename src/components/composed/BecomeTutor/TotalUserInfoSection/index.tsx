import React from "react";
import clsx from "clsx";

import styles from "./index.module.scss";

const TotalUserInfoSection = () => {
  return (
    <div className={styles.total_user_info_section}>
      <div className={styles.section_inner}>
        <div className={styles.info_item}>
          <p>50</p>
          <label>States Nationwide</label>
        </div>
        <div className={styles.between}></div>
        <div className={styles.info_item}>
          <p>1000+</p>
          <label>Subjects</label>
        </div>
        <div className={styles.between}></div>
        <div className={styles.info_item}>
          <p>10000</p>
          <label>Tutors</label>
        </div>
      </div>
    </div>
  );
};

export default TotalUserInfoSection;
