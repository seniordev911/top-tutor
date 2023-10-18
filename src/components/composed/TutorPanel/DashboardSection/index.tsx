import React, { FC, useEffect, useContext, useState } from "react";
import Image from "next/image";
import getConfig from "next/config";

import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import Button from "@/components/based/Button";
import IconDropdown, { Option } from "@/components/based/IconDropdown";
import LoginHoursModal from "@/components/navigation/Tutorpanel/LoginHoursModal";
import StudentsForOnlineSessionModal from "@/components/navigation/Tutorpanel/StudentsForOnlineSesstionModal";
import SendLinkModal from "@/components/navigation/Tutorpanel/SendLinkModal";

import PersonImage from "@/assets/images/tutorpanel/dashboard/person.png";
import WelcomeBackImage from "@/assets/images/tutorpanel/dashboard/welcome-back.png";
import EditIcon from "@/assets/images/tutorpanel/edit.svg";
import DeleteIcon from "@/assets/images/tutorpanel/delete.svg";
import ThreeDotIcon from "@/assets/images/tutorpanel/three-dot.svg";
import axios from "axios";

interface IData {
  _id?: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  grade: string;
  subjects: string[];
}

interface ITableRow {
  data: IData;
}

const TableRow: FC<ITableRow> = ({ data }) => {
  const handleDelete = () => {
    console.log("handle delete");
  };
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const onClose = () => {
    setDropdownOpen(false);
  };
  const options = [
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
      <div className={styles.grade}>{data.grade}th</div>
      <div className={styles.subject}>
        {data.subjects.map((item: string) => (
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
  const { tutorBasicInfo, searchValue } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const { publicRuntimeConfig } = getConfig();
  const [students, setStudents] = useState([]);
  const [loginHoursModalOpened, setLoginHoursModalOpened] = useState(false);
  const [selectStudentModalOpened, setSelectStudentModalOpened] =
    useState(false);
  const [sendLinkModalOpened, setSendLinkModalOpened] = useState(false);

  useEffect(() => {
    if (tutorBasicInfo && searchValue === "")
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/customer/getcustomerwithtutorid/${tutorBasicInfo.id}/none`
        )
        .then((res) => {
          console.log(res, "res from getting students list");
          setStudents(res.data.students);
        })
        .catch((err) => {
          console.log(err);
        });
    else if (tutorBasicInfo && searchValue !== "")
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/customer/getcustomerwithtutorid/${tutorBasicInfo.id}/${searchValue}`
        )
        .then((res) => {
          console.log(res, "res from getting students list");
          setStudents(res.data.students);
        })
        .catch((err) => {
          console.log(err);
        });
  }, [tutorBasicInfo, searchValue]);

  return (
    <div className={styles.dashboard_section}>
      <div className={styles.welcome}>
        <p>
          <Image src={PersonImage} />
          Welcome Back, {tutorBasicInfo?.first_name} {tutorBasicInfo?.last_name}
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
          {students.map((item, index) => (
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
