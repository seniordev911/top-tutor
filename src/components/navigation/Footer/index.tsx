import React from "react";
import { useRouter } from "next/router";
import Image from "next/image";

import styles from "./index.module.scss";

import LogoImage from "@/assets/images/logo.png";

const Footer = () => {
  const router = useRouter();
  return (
    <div className={styles.footer}>
      <div className={styles.footer_inner}>
        <div className={styles.main}>
          <a className={styles.logo_wrap}>
            <Image src={LogoImage} alt="logo" />
          </a>
          <div className={styles.link_list}>
            <p>Read Our Blog</p>
            <label>The Toptier Tutor Blog</label>
          </div>
          <div className={styles.link_list}>
            <p>Help</p>
            <label>www.toptiertutoring.com</label>
            <label>info@toptiertutoring.com</label>
            <label>+1-888-819-4833</label>
          </div>
        </div>
        <div className={styles.bottom}>
          <label>@All right reserved . ToptierTutoring2023</label>
          <div className={styles.sitemap}>Sitemap</div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
