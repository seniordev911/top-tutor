import React, { FC, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";
import IconDropdown, { Option } from "@/components/based/IconDropdown";

import PersonImage from "@/assets/images/tutorpanel/dashboard/person.png";
import WelcomeBackImage from "@/assets/images/tutorpanel/dashboard/welcome-back.png";
import EditIcon from "@/assets/images/tutorpanel/edit.svg";
import DeleteIcon from "@/assets/images/tutorpanel/delete.svg";
import ThreeDotIcon from "@/assets/images/tutorpanel/three-dot.svg";
import LoginHoursModal from "@/components/navigation/Tutorpanel/LoginHoursModal";
import StudentsForOnlineSessionModal from "@/components/navigation/Tutorpanel/StudentsForOnlineSesstionModal";
import SendLinkModal from "@/components/navigation/Tutorpanel/SendLinkModal";

interface IData {
  _id?: string;
  address?: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  credit?: string;
  status?: string;
  students?: any;
  created_at?: string;
  notes?: any;
}

interface ITableRow {
  data: IData;
}

const TableRow: FC<ITableRow> = ({ data }) => {
  const handleDelete = () => {
    console.log("handle delete");
  };
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const onClose = () => {
    setDropdownOpen(false);
  };
  const options = [
    {
      icon: EditIcon,
      label: "Edit",
      onClick: () => console.log(""),
    },
    {
      icon: DeleteIcon,
      label: "Delete",
      onClick: () => handleDelete(),
    },
  ];
  return (
    <div className={styles.table_row}>
      <div className={styles.name}>
        {data.first_name} {data.last_name}
      </div>
      <div className={styles.phone}>{data.phone_number}</div>
      <div className={styles.email}>{data.email}</div>
      <div className={styles.grade}>{data.students[0].grade_level}th</div>
      <div className={styles.subject}>
        {data.students[0].subject.map((item: string) => (
          <React.Fragment key={item}>{item}, </React.Fragment>
        ))}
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
              // setValue={item.setValue}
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
      email: "sarah.johnson@example.com",
      first_name: "Sarah",
      last_name: "Johnson",
      phone_number: "(555) 123-4567",
      students: [
        {
          grade_level: 10,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "ethan.smith@example.com",
      first_name: "Ethan",
      last_name: "Smith",
      phone_number: "(555) 987-6543",
      students: [
        {
          grade_level: 9,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "olivia.williams@example.com",
      first_name: "Olivia",
      last_name: "Williams",
      phone_number: "(555) 123-4567",
      students: [
        {
          grade_level: 11,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "liam.brown@example.com",
      first_name: "Liam",
      last_name: "Brown",
      phone_number: "(555) 222-3333",
      students: [
        {
          grade_level: 12,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "ava.davis@example.com",
      first_name: "Ava",
      last_name: "Davis",
      phone_number: "(555) 123-4567",
      students: [
        {
          grade_level: 10,
          subject: ["Biology", "Physics"],
        },
      ],
    },
  ];
  const [loginHoursModalOpened, setLoginHoursModalOpened] = useState(false);
  const [selectStudentModalOpened, setSelectStudentModalOpened] =
    useState(false);
  const [sendLinkModalOpened, setSendLinkModalOpened] = useState(false);
  return (
    <div className={styles.dashboard_section}>
      <div className={styles.welcome}>
        <p>
          <Image src={PersonImage} />
          Welcome Back, Usama
        </p>
        <label>
          This week you have been tutoring for <span>4</span> consecutive days!
          <br /> Keep it up and improve!
        </label>
        <div className={styles.background_image}>
          <Image src={WelcomeBackImage} />
        </div>
      </div>
      <div className={styles.title_wrap}>
        <h2>My Students</h2>
        <div className={styles.button_wrap}>
          <Button onClick={() => setLoginHoursModalOpened(true)}>
            Login Hours
          </Button>
          <Button onClick={() => setSelectStudentModalOpened(true)}>
            Create Online Session
          </Button>
        </div>
      </div>
      <div className={styles.table}>
        <div className={styles.thead}>
          <div className={styles.name}>Full Name</div>
          <div className={styles.phone}>Phone No.</div>
          <div className={styles.email}>Email</div>
          <div className={styles.grade}>Student Grade</div>
          <div className={styles.subject}>Student Subject</div>
        </div>
        <div className={styles.tbody}>
          {data.map((item, index) => (
            <TableRow data={item} key={index} />
          ))}
        </div>
      </div>
      <LoginHoursModal
        open={loginHoursModalOpened}
        setOpen={setLoginHoursModalOpened}
      />
      <StudentsForOnlineSessionModal
        open={selectStudentModalOpened}
        setOpen={setSelectStudentModalOpened}
        setSendLinkModalOpened={setSendLinkModalOpened}
      />
      <SendLinkModal
        open={sendLinkModalOpened}
        setOpen={setSendLinkModalOpened}
      />
    </div>
  );
};

export default DashboardSection;
