import React, { useContext } from "react";
import Image from "next/image";
import { useRouter } from "next/router";

import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import Button from "@/components/based/Button";

import SearchIcon from "@/assets/images/tutorpanel/header/search.svg";
import RingIcon from "@/assets/images/tutorpanel/header/ring.svg";
import HamburgerIcon from "@/assets/images/hamburger.svg";

const TutorpanelHeader = () => {
  const { sidebarCollapsed, setSidebarCollapsed, searchValue, setSearchValue } =
    useContext(TutorPanelContext) as TutorPanelContextType;
  const router = useRouter();

  const logOut = () => {
    if (router.pathname.includes("/tutorpanel")) {
      localStorage.removeItem("toptier-tutor-token");
      sessionStorage.removeItem("toptier-tutor-token");
      router.push("/");
    }
    if (router.pathname.includes("/studentpanel")) {
      localStorage.removeItem("toptier-student-token");
      sessionStorage.removeItem("toptier-student-token");
      router.push("/");
    }
  };
  return (
    <div className={styles.toppanel_header}>
      <div className={styles.first_line}>
        <Button
          theme="white"
          className={styles.hamburger_button}
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          <Image src={HamburgerIcon} />
        </Button>
        <div className={styles.search_wrap}>
          <Image src={SearchIcon} />
          <input
            placeholder="Search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
        <div className={styles.info_group}>
          <div className={styles.ring}>
            <Image src={RingIcon} />
          </div>
          <Button theme="white" onClick={logOut}>
            Log Out
          </Button>
        </div>
      </div>
      <div className={styles.second_line}>
        <div className={styles.search_wrap}>
          <Image src={SearchIcon} />
          <input placeholder="Search" />
        </div>
      </div>
    </div>
  );
};

export default TutorpanelHeader;
