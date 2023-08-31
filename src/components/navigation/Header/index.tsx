import React, { FC, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

import styles from "./index.module.scss";

import LogoImage from "@/assets/images/logo.png";
import ArrowBottomIcon from "@/assets/images/arrow-bottom.svg";
import HamburgerIcon from "@/assets/images/hamburger.svg";
import { APP_ROUTES } from "@/config/routes";

const Header = () => {
  const router = useRouter();
  return (
    <div className={styles.header}>
      {/* <div className={styles.header_top}>
        <p className={styles.first_part}>We are open now</p>
        <p>CALL US: +1-888-819-4833</p>
        <p>We are open now</p>
      </div> */}
      <div className={styles.nav_bar}>
        <div className={styles.nav_bar_inner}>
          <a onClick={() => router.push("/")} className={styles.logo_image}>
            <Image alt="logo" src={LogoImage} />
          </a>
          <div className={styles.nav_dropdown}>
            <label>Subject</label>{" "}
            <Image src={ArrowBottomIcon} alt="arrow icon" />
          </div>
          <div className={styles.nav_dropdown}>
            <label>Test Preprations</label>{" "}
            <Image src={ArrowBottomIcon} alt="arrow icon" />
          </div>
          <div className={styles.nav_dropdown}>
            <label>Popular Cities</label>{" "}
            <Image src={ArrowBottomIcon} alt="arrow icon" />
          </div>
          <button className={styles.mobile_nav_button}>
            <Image src={HamburgerIcon} alt="hamburger" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
