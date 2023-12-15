import React, { FC, useEffect, useContext, useState } from "react";
import Image from "next/image";
import getConfig from "next/config";
import axios from "axios";

import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import Button from "@/components/based/Button";
// import IconDropdown, { Option } from "@/components/based/IconDropdown";
import LoginHoursModal from "@/components/navigation/Tutorpanel/LoginHoursModal";
import StudentsForOnlineSessionModal from "@/components/navigation/Tutorpanel/StudentsForOnlineSesstionModal";
import SendLinkModal from "@/components/navigation/Tutorpanel/SendLinkModal";
import GoGetPaidModal from "@/components/navigation/Tutorpanel/GoGetPaidModal";

import WelcomeBackImage from "@/assets/images/tutorpanel/dashboard/welcome-back.png";
import LeftArrowIcon from "@/assets/images/tutorpanel/arrow-left.svg";
import RightArrowIcon from "@/assets/images/tutorpanel/arrow-right.svg";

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
    </div>
  );
};

const DashboardSection = () => {
  const { tutorBasicInfo, searchValue } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const { publicRuntimeConfig } = getConfig();
  const [students, setStudents] = useState([]);
  const [emails, setEmail] = useState<string[]>([]);
  const [goGetPaidModalOpened, setGoGetPaidModalOpened] = useState(false);
  const [loginHoursModalOpened, setLoginHoursModalOpened] = useState(false);
  const [selectStudentModalOpened, setSelectStudentModalOpened] =
    useState(false);
  const [sendLinkModalOpened, setSendLinkModalOpened] = useState(false);
  const [page, setPage] = useState(1);

  const increasePage = () => {
    setPage(page + 1);
  }

  const decreasePage = () => {
    if(page>1){
      setPage(page - 1);
    }
  }

  // get students for table
  useEffect(() => {
    if (tutorBasicInfo)
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/customer/get-customer-with-tutor-id/${tutorBasicInfo.id}/${searchValue === ""?'none':searchValue}/${page}`
        )
        .then((res) => {
          setStudents(res.data.students);
        })
        .catch((err) => {
          console.log(err);
        });
  }, [tutorBasicInfo, searchValue, page]);

  // get all customer email list
  useEffect(() => {
    if (tutorBasicInfo) {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/customer/get-emaillist-with-customerid/${tutorBasicInfo.id}`
        )
        .then((res) => {
          setEmail(res.data.emails);
        })
        .catch((err) => {
          console.log(err, "err on getting all email list");
        });
    }
  }, [tutorBasicInfo]);

  // check tutor bank created
  // useEffect(() => {
  //   if (tutorBasicInfo) {
  //     axios
  //       .get(
  //         `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/check-tutor-account/${tutorBasicInfo.id}`
  //       )
  //       .then((res) => {
  //         console.log(res, "res on check account");
  //         if (!res.data.stripeAccountCreated) {
  //           setGoGetPaidModalOpened(true);
  //         }
  //       })
  //       .catch((err) => {
  //         console.log(err, "err");
  //       });
  //   }
  // }, [tutorBasicInfo]);

  return (
    <div className={styles.dashboard_section}>
      <div className={styles.welcome}>
        <p>
          <img src={tutorBasicInfo?.image} />
          Welcome Back, {tutorBasicInfo?.first_name} {tutorBasicInfo?.last_name}
        </p>
        {/* <label>
          This week you have been tutoring for <span>4</span> consecutive days!
          <br /> Keep it up and improve!
        </label> */}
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
      <div className={styles.pagination}>
        <button className={styles.arrow}>
          <Image src={LeftArrowIcon} alt="left" onClick={decreasePage} />
        </button>
        <input className={styles.page} type="number" value={page} onChange={(e) => setPage(parseInt(e.target.value))} />
        <button className={styles.arrow}>
          <Image src={RightArrowIcon} alt="right" onClick={increasePage} />
        </button>
      </div>
      <GoGetPaidModal
        open={goGetPaidModalOpened}
        setOpen={setGoGetPaidModalOpened}
      />
      <LoginHoursModal
        open={loginHoursModalOpened}
        setOpen={setLoginHoursModalOpened}
        sourceEmails={emails}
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
