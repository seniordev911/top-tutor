import React, { FC } from "react";

import styles from "./index.module.scss";

interface ICallUsSection {
  title1: string;
  title2?: string;
}

const CallUsSection: FC<ICallUsSection> = ({ title1, title2 = "" }) => {
  return (
    <div className={styles.ready_section}>
      <div className={styles.section_inner}>
        <h2>{title1} </h2>
        {title2 !== "" ? <h2>{title2}</h2> : <></>}
        <div className={styles.call_group}>
          <p>Call Us Now</p>
          <div className={styles.number}>
            <label>+1-888-819-4833</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallUsSection;
