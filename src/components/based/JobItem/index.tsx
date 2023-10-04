import React, { FC, useState } from "react";
import Image, { StaticImageData } from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";

import MessagingIcon from "@/assets/images/tutorpanel/messaging.svg";

interface IData {
  CustomerPhoto: StaticImageData;
  title: string;
  name: string;
  hourly_rate: number;
  subject: string;
  grade: number;
  description: string;
}

interface IJobItem {
  data: IData;
  className?: string;
}

const JobItem: FC<IJobItem> = ({ data, className }) => {
  return (
    <div className={clsx(styles.job_item, className)}>
      <div className={styles.item_header}>
        <div className={styles.customer_info}>
          <Image src={data.CustomerPhoto} alt="customer" />
          <div className={styles.customer_info_detail}>
            <div className={styles.job_title}>{data.title}</div>
            <label>
              {data.name} Hourly Rate: ${data.hourly_rate}
            </label>
          </div>
        </div>
      </div>
      <div className={styles.middle_data}>
        <label>
          Subject: <span>{data.subject}</span>
        </label>
        <label>
          Grade: <span>{data.grade}th</span>
        </label>
      </div>
      <p>{data.description}</p>
      <div className={styles.footer}>
        <Button className={styles.apply_button}>Apply</Button>
        <Button theme="white" className={styles.messaging_button}>
          <Image src={MessagingIcon} />
        </Button>
      </div>
    </div>
  );
};

export default JobItem;
