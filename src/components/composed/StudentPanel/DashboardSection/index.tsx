import React, { useState, FC } from "react";
import Image, { StaticImageData } from "next/image";

import styles from "./index.module.scss";

import IconDropdown, { Option } from "@/components/based/IconDropdown";

import OliviaPhoto from "@/assets/images/studentpanel/olivia.png";
import WelcomeBackImage from "@/assets/images/tutorpanel/dashboard/welcome-back.png";
import DeleteIcon from "@/assets/images/tutorpanel/delete.svg";
import ThreeDotIcon from "@/assets/images/tutorpanel/three-dot.svg";
import PersonImage1 from "@/assets/images/studentpanel/person1.png";
import PersonImage2 from "@/assets/images/studentpanel/person2.png";
import PersonImage3 from "@/assets/images/studentpanel/person3.png";
import PersonImage4 from "@/assets/images/studentpanel/person4.png";

interface IData {
  _id?: string;
  first_name: string;
  last_name: string;
  image: StaticImageData;
  phone_number: string;
  email: string;
  middle_school?: string[];
  mathmatic?: string[];
  science?: string[];
  history?: string[];
  business?: string[];
  humanity?: string[];
  learning_difference?: string[];
  teach?: string[];
  app_level?: string[];
  k_event?: string[];
  high_school_exam?: string[];
  app_exam?: string[];
  college_exam?: string[];
  grade_level_exam?: string[];
  certification?: string[];
  status?: string;
}

interface ITableRow {
  data: IData;
  setData?: (value: IData[]) => void;
}

const TableRow: FC<ITableRow> = ({ data, setData }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const onClose = () => {
    setDropdownOpen(false);
  };
  const subject = [
    ...data.middle_school,
    // ...data.mathmatic,
    // ...data.science,
    // ...data.history,
    // ...data.business,
    // ...data.humanity,
    // ...data.learning_difference,
    // ...data.teach,
    // ...data.app_level,
    // ...data.k_event,
    // ...data.high_school_exam,
    // ...data.app_exam,
    // ...data.college_exam,
    // ...data.grade_level_exam,
    // ...data.certification,
  ];
  const options = [
    {
      icon: DeleteIcon,
      label: "Delete",
      onClick: () => console.log("delete"),
    },
  ];
  return (
    <div className={styles.table_row}>
      <div className={styles.name}>
        <Image src={data.image} alt="person" />
        {data.first_name} {data.last_name}
      </div>
      <div className={styles.phone}>{data.phone_number}</div>
      <div className={styles.email}>{data.email}</div>
      <div className={styles.subject}>
        {subject[0]}
        {subject[1] ? `, ${subject[1]}` : ""}
        {subject.length > 3 ? ` + ${subject.length - 2}` : ""}
      </div>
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
              onClick={item.onClick}
            />
          ))}
        </div>
      </IconDropdown>
    </div>
  );
};

const DashboardSection = () => {
  const data = [
    {
      first_name: "Xavier",
      last_name: "Serrano",
      image: PersonImage1,
      phone_number: "(555) 123-4567",
      email: "xavier.serrano@example.com",
      middle_school: ["Biology", "Physics"],
    },
    {
      first_name: "Liam",
      last_name: "Anderso",
      image: PersonImage2,
      phone_number: "(555) 234-5678",
      email: "liam.anderso@example.com",
      middle_school: ["Biology", "Physics"],
    },
    {
      first_name: "Isabella",
      last_name: "Wilson",
      image: PersonImage3,
      phone_number: "(555) 901-2345",
      email: "isabella.wilson@example.com",
      middle_school: ["Biology", "Physics"],
    },
    {
      first_name: "Benjamin",
      last_name: "Wilson",
      image: PersonImage4,
      phone_number: "(555) 012-3456",
      email: "benjamin.wilson@example.com",
      middle_school: ["Biology", "Physics"],
    },
  ];
  return (
    <div className={styles.dashboard_section}>
      <div className={styles.welcome}>
        <p>
          <Image src={OliviaPhoto} />
          Welcome Back, Olivia
        </p>
        <label>
          This week you have been tutoring for <span>4</span> consecutive days!
          <br /> Keep it up and improve!
        </label>
        <div className={styles.background_image}>
          <Image src={WelcomeBackImage} />
        </div>
      </div>
      <h2>
        Credits: <span>$650</span> <br />
        <br />
        My Tutors
      </h2>
      <div className={styles.table}>
        <div className={styles.thead}>
          <div className={styles.name}>Full Name</div>
          <div className={styles.phone}>Phone No.</div>
          <div className={styles.email}>Email</div>
          <div className={styles.subject}>Subjects</div>
        </div>
        <div className={styles.tbody}>
          {data ? (
            data.map((item, index) => <TableRow data={item} key={index} />)
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardSection;
