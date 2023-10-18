import React, { FC, useState, useContext, useEffect } from "react";
import Image from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";

import MessagingIcon from "@/assets/images/tutorpanel/messaging.svg";
import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";

interface IData {
  _id: string;
  title: string;
  customer_first_name: string;
  customer_last_name: string;
  name: string;
  job_hourly: number;
  subjects: string[];
  customer_grade: string;
  description: string;
  applied_tutor_ids: any;
}

interface IJobItem {
  data: IData;
  className?: string;
  onClickApply?: (value: string) => void;
}

const JobItem: FC<IJobItem> = ({ data, className, onClickApply }) => {
  const [isApplied, setIsApplied] = useState(false);
  const { tutorBasicInfo } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  useEffect(() => {
    if (tutorBasicInfo) {
      if (data.applied_tutor_ids.includes(tutorBasicInfo.id))
        setIsApplied(true);
    }
  }, [tutorBasicInfo]);
  return (
    <div className={clsx(styles.job_item, className)}>
      <div className={styles.item_header}>
        <div className={styles.customer_info_detail}>
          <div className={styles.job_title}>{data.title}</div>
          <label>
            {data.customer_first_name} {data.customer_last_name} Hourly Rate: $
            {data.job_hourly}
          </label>
        </div>
      </div>
      <div className={styles.middle_data}>
        <label>
          Subject:{" "}
          <span>
            {" "}
            {data.subjects.map((item) => (
              <React.Fragment key={item}>{item}, </React.Fragment>
            ))}
          </span>
        </label>
        <label>
          Grade: <span>{data.customer_grade}th</span>
        </label>
      </div>
      <p>{data.description}</p>
      <div className={styles.footer}>
        <Button
          className={clsx(styles.apply_button, {
            [styles.disabled]: isApplied,
          })}
          onClickWithValue={() => onClickApply(data._id)}
          disabled={isApplied}
        >
          Apply
        </Button>
        <Button theme="white" className={styles.messaging_button}>
          <Image src={MessagingIcon} />
        </Button>
      </div>
    </div>
  );
};

export default JobItem;
