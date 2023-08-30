import React, { FC, useState } from "react";
import { Collapse } from "react-collapse";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";

import styles from "./index.module.scss";

interface IFaqData {
  question: string;
  answer: string;
}

interface IFaqItem {
  data: IFaqData;
  index: number;
}

interface IFaqSection {
  title: string;
  faqs: IFaqData[];
}

const FaqItem: FC<IFaqItem> = ({ data, index }) => {
  console.log(index, "index");
  const [collapsed, setCollapsed] = useState(index === 0 ? true : false);
  return (
    <div className={styles.faq_item}>
      <div className={styles.question} onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? (
          <div className={styles.icon}>
            <AiOutlineMinus />
          </div>
        ) : (
          <div className={styles.icon}>
            <AiOutlinePlus />
          </div>
        )}
        <p>{data.question}</p>
      </div>
      <Collapse isOpened={collapsed}>
        <div className={styles.answer}>{data.answer}</div>
      </Collapse>
    </div>
  );
};

const FaqSection: FC<IFaqSection> = ({ title, faqs }) => {
  return (
    <div className={styles.faq_section}>
      <div className={styles.section_inner}>
        <h2>{title}</h2>
        <div className={styles.faq_group}>
          {faqs.map((item, index) => (
            <FaqItem data={item} index={index} key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
