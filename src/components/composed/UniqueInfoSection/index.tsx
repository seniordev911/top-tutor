import React, { FC } from "react";

import styles from "./index.module.scss";

interface IData {
  title: string;
  content: string;
}

interface IUniqueInfoSection {
  data: IData[];
}

const UniqueInfoSection: FC<IUniqueInfoSection> = ({ data }) => {
  return (
    <div className={styles.unique_info_section}>
      <div className={styles.section_inner}>
        {data.map((item, index) => (
          <div className={styles.info_item} key={index}>
            <h2>{item.title}</h2>
            <p>{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UniqueInfoSection;
