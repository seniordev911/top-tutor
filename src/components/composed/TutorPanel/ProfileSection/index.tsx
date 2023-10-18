import React, { useContext, useState, useEffect } from "react";
import Image from "next/image";
import getConfig from "next/config";
import { useRouter } from "next/router";
import axios from "axios";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";
import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";

import BackgroundImage from "@/assets/images/tutorpanel/profile/profile-background.png";
import FlagImage from "@/assets/images/tutorpanel/profile/flag.png";

const ProfileSection = () => {
  const router = useRouter();
  const { publicRuntimeConfig } = getConfig();
  const { tutorBasicInfo } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const [profileImage, setProfileImage] = useState("");
  const [backgroundImage, setBackgroundImage] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (tutorBasicInfo?.id)
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/gettutor/${tutorBasicInfo?.id}`
        )
        .then((res) => {
          setProfileImage(res.data.tutor.image);
          setBackgroundImage(res.data.tutor.background_image);
          setFirstName(res.data.tutor.first_name);
          setLastName(res.data.tutor.last_name);
          setAddress(res.data.tutor.address);
          setEmail(res.data.tutor.email);
          setSubject([
            ...res.data.tutor.grade_level,
            ...res.data.tutor.middle_school,
            ...res.data.tutor.mathmatic,
            ...res.data.tutor.science,
            ...res.data.tutor.history,
            ...res.data.tutor.business,
            ...res.data.tutor.humanity,
            ...res.data.tutor.learning_difference,
            ...res.data.tutor.teach,
            ...res.data.tutor.app_level,
            ...res.data.tutor.k_event,
            ...res.data.tutor.high_school_exam,
            ...res.data.tutor.app_exam,
            ...res.data.tutor.college_exam,
            ...res.data.tutor.grade_level_exam,
            ...res.data.tutor.certification,
          ]);
          setTitle(res.data.tutor.title);
          setDescription(res.data.tutor.description);
        })
        .catch((err) => {
          console.log(err);
        });
  }, [tutorBasicInfo]);

  return (
    <div className={styles.profile_section}>
      <h2>My Profile</h2>
      <div className={styles.user_info}>
        <div className={styles.background_image}>
          {backgroundImage ? (
            <img src={backgroundImage} />
          ) : (
            <Image src={BackgroundImage} />
          )}
        </div>
        <div className={styles.user_info_inner}>
          <div className={styles.user_photo}>
            <img src={profileImage} />
          </div>
          <div className={styles.button_wrap}>
            <Button
              theme="white"
              onClick={() => router.push("/tutorpanel/editprofile")}
            >
              Edit Profile
            </Button>
          </div>
          <div className={styles.name}>
            {firstName} {lastName}
          </div>
          <div className={styles.location}>
            <Image src={FlagImage} /> {address}
          </div>
          <div className={styles.email}>
            <label>{email}</label>
            <rect />
            <label>In-person & online tutor</label>
          </div>
        </div>
      </div>
      <div className={styles.subjects_wrap}>
        <p>Teaching Subjects</p>
        <div className={styles.subjects}>
          {subject.map((item) => (
            <div className={styles.subject} key={item}>
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.more_info}>
        <p>Title</p>
        <label>{title}</label>
        <p className={styles.description}>Description</p>
        <label>{description}</label>
      </div>
    </div>
  );
};

export default ProfileSection;
