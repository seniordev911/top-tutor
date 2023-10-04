import React, { FC, useState } from "react";
import Image from "next/image";

import styles from "./index.module.scss";

import IconDropdown, { Option } from "@/components/based/IconDropdown";

import ThreeDotIcon from "@/assets/images/tutorpanel/three-dot.svg";
import LeftArrowIcon from "@/assets/images/tutorpanel/arrow-left.svg";
import RightArrowIcon from "@/assets/images/tutorpanel/arrow-right.svg";
import EditIcon from "@/assets/images/tutorpanel/edit.svg";
import DeleteIcon from "@/assets/images/tutorpanel/delete.svg";

interface IData {
  name: string;
  student: string;
  date: string;
  subject: string;
  time_in: string;
  time_out: string;
  tutor_pay: number;
  student_charge: number;
}

interface ITableRow {
  data: IData;
}

const TableRow: FC<ITableRow> = ({ data }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const onClose = () => {
    setDropdownOpen(false);
  };
  const options = [
    {
      icon: EditIcon,
      label: "Edit",
    },
    {
      icon: DeleteIcon,
      label: "Delete",
    },
  ];
  return (
    <div className={styles.table_row}>
      <div className={styles.name}>{data.name}</div>
      <div className={styles.student}>{data.student}</div>
      <div className={styles.date}>{data.date}</div>
      <div className={styles.subject}>{data.subject}</div>
      <div className={styles.time_in}>{data.time_in}</div>
      <div className={styles.time_out}>{data.time_out}</div>
      <div className={styles.tutor_pay}>{data.tutor_pay}</div>
      <div className={styles.student_charge}>{data.student_charge}</div>
      <div className={styles.setting_dropdown}>
        <IconDropdown
          isOpen={dropdownOpen}
          onClose={onClose}
          className={styles.setting}
          target={
            <button
              className={styles.select_button}
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <Image alt="setting" src={ThreeDotIcon} />
            </button>
          }
        >
          <div>
            {options.map((item, index) => (
              <Option
                key={index}
                label={item.label}
                icon={item.icon}
                // setValue={item.setValue}
              />
            ))}
          </div>
        </IconDropdown>
      </div>
    </div>
  );
};

const TimeSheetsSection = () => {
  const data = [
    {
      name: "Xavier Serrano",
      student: "Sarah Johnson",
      date: "28, Aug 2023",
      subject: "Biology, Physics +1",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
    {
      name: "Liam Anderso",
      student: "Ethan Smith",
      date: "01, Sep 2023",
      subject: "Arts, History +3",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
    {
      name: "Isabella Wilson",
      student: "Olivia Williams",
      date: "28, Aug 2023",
      subject: "Physical Education +1",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
    {
      name: "Benjamin Wilson",
      student: "Liam Brown",
      date: "01, Sep 2023",
      subject: "Music, Geography +1",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
    {
      name: "Elijah Martinez",
      student: "Ava Davis",
      date: "01, Sep 2023",
      subject: "Literature, Physics +2",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
    {
      name: "Mia Martinez",
      student: "Noah Wilson",
      date: "01, Sep 2023",
      subject: "Science, Biology +1",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
    {
      name: "Lucas Taylor",
      student: "Mia Johnson",
      date: "01, Sep 2023",
      subject: "Music, Statistics +1",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
    {
      name: "Evelyn Martin",
      student: "Aiden White",
      date: "01, Sep 2023",
      subject: "Arts, History +3",
      time_in: "09:00",
      time_out: "11:25",
      tutor_pay: 30,
      student_charge: 75,
    },
  ];
  return (
    <div className={styles.time_sheets_section}>
      <h2>TimeSheets</h2>
      <div className={styles.table}>
        <div className={styles.thead}>
          <div className={styles.name}>Tutor</div>
          <div className={styles.student}>Student</div>
          <div className={styles.date}>Date</div>
          <div className={styles.subject}>Subjects</div>
          <div className={styles.time_in}>Time In</div>
          <div className={styles.time_out}>Time Out</div>
          <div className={styles.tutor_pay}>Tutor Pay</div>
          <div className={styles.student_charge}>Student Charge</div>
        </div>
        <div className={styles.tbody}>
          {data.map((item, index) => (
            <TableRow data={item} key={index} />
          ))}
        </div>
        <div className={styles.pagination}>
          <button className={styles.arrow}>
            <Image src={LeftArrowIcon} alt="left" />
          </button>
          <button className={styles.selected}>1</button>
          <button>2</button>
          <button>3</button>
          <button>4</button>
          <button>...</button>
          <button>9</button>
          <button className={styles.arrow}>
            <Image src={RightArrowIcon} alt="right" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimeSheetsSection;
