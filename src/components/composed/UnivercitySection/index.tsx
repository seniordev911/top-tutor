import React from "react";
import Image from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

import HarvardLogo from "@/assets/images/home/harvard.png";
import PrincetonLogo from "@/assets/images/home/princeton.png";
import ColumbiaLogo from "@/assets/images/home/columbia.png";
import YaleLogo from "@/assets/images/home/yale.png";
import MITLogo from "@/assets/images/home/mit.png";
import StanfordLogo from "@/assets/images/home/stanford.png";

const UnivercitySection = () => {
  return (
    <div className={styles.univercity_section}>
      <div className={styles.section_inner}>
        <h2>Our in-person tutors have graduated from</h2>
        <div className={styles.univercity_group}>
          <div className={styles.big_univercity}>
            <div className={styles.harvard}>
              <Image src={HarvardLogo} alt="univercity logo" />
            </div>
            <p>
              <span>Harvard University</span> is a prestigious Ivy League
              institution located in <span>Cambridge</span>, Massachusetts,
              known for its academic excellence and rich history.
            </p>
          </div>
          <div className={styles.small_univercity_group}>
            <div className={styles.small_univercity}>
              <Image src={PrincetonLogo} alt="univercity logo" />
            </div>
            <div className={styles.small_univercity}>
              <Image src={ColumbiaLogo} alt="univercity logo" />
            </div>
          </div>
          <div className={clsx(styles.big_univercity, styles.mobile_hidden)}>
            <div className={styles.yale}>
              <Image src={YaleLogo} alt="univercity logo" />
            </div>
            <p>
              <span>Yale University</span> is a prestigious Ivy League
              institution known for its rich history, academic excellence, and
              diverse range of programs in New Haven, Connecticut,{" "}
              <span>USA</span>.
            </p>
          </div>
          <div className={styles.small_univercity_group}>
            <div className={styles.small_univercity}>
              <Image src={MITLogo} alt="univercity logo" />
            </div>
            <div className={styles.small_univercity}>
              <Image src={StanfordLogo} alt="univercity logo" />
            </div>
          </div>
          <div className={clsx(styles.big_univercity, styles.mobile_show)}>
            <div className={styles.yale}>
              <Image src={YaleLogo} alt="univercity logo" />
            </div>
            <p>
              <span>Yale University</span> is a prestigious Ivy League
              institution known for its rich history, academic excellence, and
              diverse range of programs in New Haven, Connecticut,{" "}
              <span>USA</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnivercitySection;
