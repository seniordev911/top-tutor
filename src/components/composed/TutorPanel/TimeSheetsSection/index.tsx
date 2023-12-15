import React, { FC, useState, useContext, useEffect } from "react";
import Image from "next/image";
import getConfig from "next/config";
import axios from "axios";
import clsx from 'clsx';

import styles from "./index.module.scss";

import IconDropdown, { Option } from "@/components/based/IconDropdown";
import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";

import ThreeDotIcon from "@/assets/images/tutorpanel/three-dot.svg";
import LeftArrowIcon from "@/assets/images/tutorpanel/arrow-left.svg";
import RightArrowIcon from "@/assets/images/tutorpanel/arrow-right.svg";
import EditIcon from "@/assets/images/tutorpanel/edit.svg";
import DeleteIcon from "@/assets/images/tutorpanel/delete.svg";

interface IData {
  student_name: string;
  date: string;
  subjects: string[];
  time_in: string;
  time_out: string;
  tutor_pay: number;
  status: string;
}

interface ITableRow {
  data: IData;
}

const TableRow: FC<ITableRow> = ({ data }) => {
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const date = new Date(data.date);
  const day = date.getDate();
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  const formattedDate = `${day.toString().padStart(2, "0")}, ${month} ${year}`;
  function convertTimeFormat(inputTime: string) {
    const [hour, minute] = inputTime.split(':');
    let outputTime = '';
    if (parseInt(hour) > 12) {
      outputTime = `${parseInt(hour) - 12}:${minute} PM`;
    } else {
      outputTime = `${hour}:${minute} AM`;
    }
    return outputTime;
  }
  return (
    <div className={styles.table_row}>
      <div className={styles.student}>{data.student_name}</div>
      <div className={styles.date}>{formattedDate}</div>
      <div className={styles.subject}>
        {data.subjects[0]}
        {data.subjects[1] ? `, ${data.subjects[1]}` : ""}
        {data.subjects.length > 2 ? ` + ${data.subjects.length - 2}` : ""}
      </div>
      <div className={styles.time_in}>{convertTimeFormat(data.time_in)}</div>
      <div className={styles.time_out}>{convertTimeFormat(data.time_out)}</div>
      <div className={styles.tutor_pay}>${data.tutor_pay}</div>
      <div
        className={clsx(styles.status, {
          [styles.approved]: data.status === "approved",
          [styles.pending]: data.status === "not approved",
        })}
      >
        {data.status === "approved"?"Approved":data.status === "not approved"?"Pending":"Disapproved"}
      </div>
    </div>
  );
};

const TimeSheetsSection = () => {
  const [timesheets, setTimesheets] = useState([]);
  const { tutorBasicInfo, searchValue } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const { publicRuntimeConfig } = getConfig();
  const [page, setPage] = useState(1);

  const increasePage = () => {
    setPage(page + 1);
  }

  const decreasePage = () => {
    if(page>1){
      setPage(page - 1);
    }
  }

  useEffect(() => {
    if (tutorBasicInfo)
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/timesheet/get-all-with-tutorid/${tutorBasicInfo.id}/${searchValue === ''?'none':searchValue}/${page}`
        )
        .then((res) => {
          console.log(res, "res on getting timesheet");
          setTimesheets(res.data.timesheets);
        })
        .catch((err) => {
          console.log(err, "err on getting timesheet");
        });
  }, [tutorBasicInfo, searchValue, page]);
  return (
    <div className={styles.time_sheets_section}>
      <h2>TimeSheets</h2>
      <div className={styles.table}>
        <div className={styles.thead}>
          <div className={styles.student}>Student</div>
          <div className={styles.date}>Date</div>
          <div className={styles.subject}>Subjects</div>
          <div className={styles.time_in}>Time In</div>
          <div className={styles.time_out}>Time Out</div>
          <div className={styles.tutor_pay}>Tutor Pay</div>
          <div className={styles.status}>Status</div>
        </div>
        <div className={styles.tbody}>
          {timesheets.map((item, index) => (
            <TableRow data={item} key={index} />
          ))}
        </div>
        <div className={styles.pagination}>
          <button className={styles.arrow}>
            <Image src={LeftArrowIcon} alt="left" onClick={decreasePage} />
          </button>
          <input className={styles.page} type="number" value={page} onChange={(e) => setPage(parseInt(e.target.value))} />
          <button className={styles.arrow}>
            <Image src={RightArrowIcon} alt="right" onClick={increasePage} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimeSheetsSection;
