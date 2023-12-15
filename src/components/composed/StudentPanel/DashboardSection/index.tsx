import React, { useState, FC, useContext, useEffect } from "react";
import Image from "next/image";
import getConfig from "next/config";
import axios from "axios";

import styles from "./index.module.scss";

import IconDropdown, { Option } from "@/components/based/IconDropdown";
import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";

import WelcomeBackImage from "@/assets/images/tutorpanel/dashboard/welcome-back.png";
import DeleteIcon from "@/assets/images/tutorpanel/delete.svg";
import ThreeDotIcon from "@/assets/images/tutorpanel/three-dot.svg";
import LeftArrowIcon from "@/assets/images/tutorpanel/arrow-left.svg";
import RightArrowIcon from "@/assets/images/tutorpanel/arrow-right.svg";

interface IData {
  _id?: string;
  first_name: string;
  last_name: string;
  image: string;
  phone_number: string;
  email: string;
  subjects: string[];
}

interface ITableRow {
  data: IData;
}

const TableRow: FC<ITableRow> = ({ data }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const onClose = () => {
    setDropdownOpen(false);
  };
  // const options = [
  //   {
  //     icon: DeleteIcon,
  //     label: "Delete",
  //     onClick: () => console.log("delete"),
  //   },
  // ];
  return (
    <div className={styles.table_row}>
      <div className={styles.name}>
        <img src={data.image} alt="person" />
        {data.first_name} {data.last_name}
      </div>
      <div className={styles.phone}>{data.phone_number}</div>
      <div className={styles.email}>{data.email}</div>
      <div className={styles.subject}>
        {data.subjects[0]}
        {data.subjects[1] ? `, ${data.subjects[1]}` : ""}
        {data.subjects.length > 3 ? ` + ${data.subjects.length - 2}` : ""}
      </div>
      {/* <IconDropdown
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
      </IconDropdown> */}
    </div>
  );
};

const DashboardSection = () => {
  const { publicRuntimeConfig } = getConfig();
  const { studentBasicInfo, searchValue } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const [tutors, setTutors] = useState([]);
  const [credit, setCredit] = useState(0);
  const [page, setPage] = useState(1);

  const increasePage = () => {
    setPage(page + 1);
  }

  const decreasePage = () => {
    if(page>1){
      setPage(page - 1);
    }
  }

  // get tutor list for student panel
  useEffect(() => {
    if (studentBasicInfo) {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/get-tutors-with-customerid/${studentBasicInfo.id}/${searchValue === ''?'none':searchValue}/${page}`
        )
        .then((res) => {
          console.log(res, "res from getting tutors list");
          setTutors(res.data.tutors);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [studentBasicInfo, searchValue, page]);

  // get student detail info again for update credit amount
  useEffect(() => {
    console.log(studentBasicInfo, "info");
    if (studentBasicInfo) {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/customer/get-info-detail/${studentBasicInfo.id}`
        )
        .then((res) => {
          console.log(res, "res from getting info detail");
          setCredit(res.data.customer.credit);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [studentBasicInfo]);
  return (
    <div className={styles.dashboard_section}>
      <div className={styles.welcome}>
        <p>
          Welcome Back, {studentBasicInfo?.first_name}{" "}
          {studentBasicInfo?.last_name}
        </p>
        {/* <label>
          This week you have been tutoring for <span>4</span> consecutive days!
          <br /> Keep it up and improve!
        </label> */}
        <div className={styles.background_image}>
          <Image src={WelcomeBackImage} />
        </div>
      </div>
      <h2>
        Credits: <span>${credit}</span> <br />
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
          {tutors ? (
            tutors.map((item, index) => <TableRow data={item} key={index} />)
          ) : (
            <></>
          )}
        </div>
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
  );
};

export default DashboardSection;
