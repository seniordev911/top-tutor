import React, { FC } from "react";
import Image from "next/image";

import styles from "./index.module.scss";

import BackImage from "@/assets/images/hiring-easy-back.png";

interface IHiringEasySection {
  test?: string;
  subject?: string;
  city?: string;
  state?: string;
}

const HiringEasySection: FC<IHiringEasySection> = ({
  test,
  subject,
  city,
  state,
}) => {
  return (
    <div className={styles.hiring_easy_section}>
      <div className={styles.section_inner}>
        <h2>
          Hiring a {test ? `[${test}]` : ""}{" "}
          {subject ? `[${subject}]` : city ? "Local" : ""} tutor{" "}
          {city ? `[${city}], [${state}]` : "near Me"} has never been easier
        </h2>
        <div className={styles.main_wrap}>
          <div className={styles.left}>
            <Image src={BackImage} alt="back" />
          </div>
          {test ? (
            <div className={styles.right}>
              <p>
                <span className={styles.preference}>
                  Provide your [{test}] Tutor preference:
                </span>{" "}
                Provide us with specific details about what you're seeking in a{" "}
                <span>[{test}]</span> tutor, such as their expertise, teaching
                style, or any other preferences. We'll take the time to sift
                through our options and connect you with the most suitable{" "}
                <span>[{test}]</span> tutor for your needs.{" "}
              </p>
              <p>
                <span className={styles.tutoring}>
                  Hire and schedule [{test}] tutoring:
                </span>{" "}
                Upon successfully identifying a suitable <span>[{test}]</span>{" "}
                tutor for you, you will have the opportunity to hire them.
                Following that, you can personally coordinate and set up your{" "}
                <span>[{test}]</span>
                tutoring sessions according to your preferred schedule.
              </p>
              <p>
                <span className={styles.progress}>
                  Attend sessions and manage your [{test}] tutoring progress:
                </span>
                Actively participate in your <span>[{test}]</span> tutoring
                sessions with your <span>[{test}]</span> tutor, as you continue
                with your learning journey. Use your dashboard to keep a
                comprehensive track of your progress and review your timesheets.
              </p>
            </div>
          ) : (
            <></>
          )}
          {subject && !city ? (
            <div className={styles.right}>
              <p>
                <span className={styles.preference}>
                  Provide your [{subject}] Tutor preference:
                </span>{" "}
                Provide us with specific details about what you're seeking in a{" "}
                <span>[{subject}]</span> tutor, such as their expertise,
                teaching style, or any other preferences. We'll take the time to
                sift through our options and connect you with the most suitable{" "}
                <span>[{subject}]</span> tutor for your needs.{" "}
              </p>
              <p>
                <span className={styles.tutoring}>
                  Hire and schedule [{subject}] tutoring:
                </span>{" "}
                Upon successfully identifying a suitable{" "}
                <span>[{subject}]</span> tutor for you, you will have the
                opportunity to hire them. Following that, you can personally
                coordinate and set up your <span>[{subject}]</span>
                tutoring sessions according to your preferred schedule.
              </p>
              <p>
                <span className={styles.progress}>
                  Attend sessions and manage your [{subject}] tutoring progress:
                </span>
                Actively participate in your <span>[{subject}]</span> tutoring
                sessions with your <span>[{subject}]</span> tutor, as you
                continue with your learning journey. Use your dashboard to keep
                a comprehensive track of your progress and review your
                timesheets.
              </p>
            </div>
          ) : (
            <></>
          )}
          {!subject && city ? (
            <div className={styles.right}>
              <p>
                <span className={styles.preference}>
                  Provide your preference:
                </span>{" "}
                Provide us with specific details about what you're seeking in a
                tutor, such as their expertise, teaching style, or any other
                preferences. We'll take the time to sift through our options and
                connect you with the most suitable tutor for your needs in [
                {city}], [{state}].{" "}
              </p>
              <p>
                <span className={styles.tutoring}>
                  Hire and schedule tutoring:
                </span>{" "}
                Upon successfully identifying a suitable tutor for you in [
                {city}], [{state}], you will have the opportunity to hire them.
                Following that, you can personally coordinate and set up your
                tutoring sessions according to your preferred schedule.
              </p>
              <p>
                <span className={styles.progress}>
                  Attend sessions and manage your tutoring progress:
                </span>
                Actively participate in your tutoring sessions with your tutor
                in [{city}], [{state}], as you continue with your learning
                journey. Use your dashboard to keep a comprehensive track of
                your progress and review your timesheets.
              </p>
            </div>
          ) : (
            <></>
          )}
          {subject && city ? (
            <div className={styles.right}>
              <p>
                <span className={styles.preference}>
                  Provide your [{subject}] Tutor preference in [{city}], [
                  {state}]:
                </span>{" "}
                Provide us with specific details about what you're seeking in a{" "}
                <span>[{subject}]</span> tutor, such as their expertise,
                teaching style, or any other preferences. We'll take the time to
                sift through our options and connect you with the most suitable{" "}
                <span>[{subject}]</span> tutor for your needs.{" "}
              </p>
              <p>
                <span className={styles.tutoring}>
                  Hire and schedule [{subject}] tutoring in [{city}], [{state}]:
                </span>{" "}
                Upon successfully identifying a suitable{" "}
                <span>[{subject}]</span> tutor for you, you will have the
                opportunity to hire them. Following that, you can personally
                coordinate and set up your <span>[{subject}]</span>
                tutoring sessions according to your preferred schedule.
              </p>
              <p>
                <span className={styles.progress}>
                  Attend sessions and manage your [{subject}] tutoring progress
                  in [{city}], [{state}]:
                </span>
                Actively participate in your <span>[{subject}]</span> tutoring
                sessions with your <span>[{subject}]</span> tutor, as you
                continue with your learning journey. Use your dashboard to keep
                a comprehensive track of your progress and review your
                timesheets.
              </p>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

export default HiringEasySection;
