import React, { FC } from "react";

import styles from "./index.module.scss";

interface IPopularListSection {
  title: string;
  list: string[];
}

const PopularListSection: FC<IPopularListSection> = ({ title, list }) => {
  return (
    <div className={styles.popular_section}>
      <div className={styles.section_inner}>
        <h2>{title}</h2>
        <div className={styles.cities}>
          <div className={styles.middle}></div>
          {list.map((item, index) => (
            <div className={styles.city} key={index}>
              <label>{item}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularListSection;
