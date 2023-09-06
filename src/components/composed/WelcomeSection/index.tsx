import React, { FC, ReactNode, useEffect, useState, useContext } from "react";
import Image from "next/image";
import clsx from "clsx";
import CreatableSelect from "react-select/creatable";
import axios from "axios";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import { useWindowSize } from "usehooks-ts";

import styles from "./index.module.scss";

import { AppContext, AppContextType } from "@/context/AppContext";
import LocationIcon from "@/assets/images/welcome/location.svg";
import bookIcon from "@/assets/images/welcome/book.svg";
import WelcomeImage from "@/assets/images/welcome/welcome-back.png";
import WelcomeMobileImag from "@/assets/images/welcome/welcome-back-mobile.png";
import ContactTutorModal from "@/components/navigation/ContactTutorModal";
import FindTutorModal from "@/components/navigation/FindTutorModal";
import { subject_options } from "@/config/subjects";
import SuccessModal from "@/components/navigation/SuccessModal";

interface IWelccomeSection {
  title: string;
  description: ReactNode;
  pageType?: string;
  scrollToTop?: () => void;
}

const WelcomeSection: FC<IWelccomeSection> = ({
  title,
  description,
  pageType,
  scrollToTop,
}) => {
  const {
    zipcode,
    subject,
    test,
    fixedPostion,
    setCity,
    setState,
    setZipcode,
    setSubject,
    setTest,
    setContactTutorModalOpened,
    setFixedPosition,
  } = useContext(AppContext) as AppContextType;
  const router = useRouter();
  const { width } = useWindowSize();
  const [selectedOption, setSelectedOption] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [initialTouchY, setInitialTouchY] = useState(0);
  const onClickFindTutor = () => {
    if (pageType === "home") {
      console.log(selectedOption, "selected option");
      if (selectedOption?.value) {
        if (selectedOption.value.type === "SUBJECT") {
          setSubject(selectedOption.value.name);
          const url = selectedOption.value.name.trim().replace(/ /g, "-");
          router.push(`subject/${url}`);
          scrollToTop();
        } else if (selectedOption.value.type === "TEST") {
          setTest(selectedOption.value.name);
          const url = selectedOption.value.name.trim().replace(/ /g, "-");
          router.push(`test/${url}`);
          window.scrollTo(0, 0);
        } else {
          setSubject(selectedOption.value);
          setContactTutorModalOpened(true);
        }
      } else {
        toast.warning("Please select subject.", {
          position: toast.POSITION.TOP_RIGHT,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          theme: "colored",
        });
      }
    } else {
      setContactTutorModalOpened(true);
    }
  };

  const handleChange = (selectedOption, { action }) => {
    setSelectedOption(selectedOption);
    if (action === "create-option") {
      console.log("New option created:", selectedOption);
      // You can save the new option or perform any other necessary action here.
    }
  };

  const handleTouchStart = (event) => {
    setIsDragging(true);
    setInitialTouchY(event.touches[0].clientY);
  };
  const handleTouchMove = (event) => {
    if (isDragging) {
      const currentTouchY = event.touches[0].clientY;
      const newDragLength = currentTouchY - initialTouchY;
      console.log(newDragLength, "newDragLength");
      if (newDragLength < -10) {
        setFixedPosition(false);
      }
    }
  };
  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (pageType === "home")
      axios
        .get("https://ipinfo.io?token=a27a89895f6bd0")
        .then((res) => {
          if (res.status === 200) {
            setCity(res.data.city);
            setState(res.data.region);
            setZipcode(res.data.postal);
          }
        })
        .catch((err) => console.log(err, "error while getting location"));
  }, []);

  useEffect(() => {
    if (window.scrollY === 0) {
      setFixedPosition(true);
    }
  }, []);

  const selectStyles = {
    option: (styles) => ({
      ...styles,
      height: "55px",
      paddingTop: "0px",
      paddingBottom: "0px",
      display: "flex",
      alignItems: "center",
      boxSizing: "border-box",
      fontSize: "18px",
    }),
    menu: (styles) => ({
      ...styles,
      height: "281px",
      overflow: "hidden",
      paddingTop: "6px",
      paddingBottom: "0px",
      width: "226px",
    }),
    menuList: (styles) => ({
      ...styles,
      overflow: "hidden",
      height: "275px",
      paddingTop: "0px",
    }),
    indicatorsContainer: (styles) => ({ ...styles, display: "none" }),
  };

  const selectMobileStyles = {
    option: (styles) => ({
      ...styles,
      height: "40px",
      paddingTop: "5px",
      paddingBottom: "5px",
      display: "flex",
      alignItems: "center",
      boxSizing: "border-box",
      fontSize: "12px",
    }),
    menu: (styles) => ({
      ...styles,
      height: "200px",
      width: "160px",
      overflow: "hidden",
      paddingBottom: "0px",
      paddingTop: "0px",
    }),
    menuList: (styles) => ({
      ...styles,
      overflow: "hidden",
      height: "200px",
      paddingTop: "0px",
    }),
    indicatorsContainer: (styles) => ({ ...styles, display: "none" }),
  };

  return (
    <>
      <div
        className={clsx(styles.welcome_section_wrap, {
          [styles.fixed]: fixedPostion === true,
        })}
      >
        <div
          className={styles.welcome_section}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.section_inner}>
            <ToastContainer
              limit={3}
              autoClose={5000}
              hideProgressBar={true}
              theme="colored"
            />
            <div
              className={clsx(styles.left, {
                [styles.test_page]: pageType === "test",
                [styles.subject_page]: pageType === "subject",
                [styles.city_page]: pageType === "city",
                [styles.both]: pageType === "both",
              })}
            >
              <h1>{title}</h1>
              {description}
              <div className={styles.finding_tutor}>
                <Image src={bookIcon} alt="subject" />
                {pageType === "home" ? (
                  <CreatableSelect
                    isClearable
                    options={subject_options}
                    onChange={handleChange}
                    // onInputChange={handleInputChange}
                    value={selectedOption}
                    placeholder="Subject"
                    styles={width > 600 ? selectStyles : selectMobileStyles}
                  />
                ) : pageType === "subject" ? (
                  <div className={styles.subject_text}>{subject}</div>
                ) : pageType === "test" ? (
                  <div className={styles.subject_text}>{test}</div>
                ) : (
                  <></>
                )}
                <div className={styles.between}></div>
                <Image src={LocationIcon} alt="location" />
                <input
                  placeholder="Zip Code"
                  value={zipcode}
                  disabled={true}
                  onChange={(e) => setZipcode(e.target.value)}
                />
                <button onClick={onClickFindTutor}>Find A Tutor</button>
              </div>
            </div>
            <div className={styles.right}>
              <div className={styles.welcome_image}>
                <Image src={WelcomeImage} alt="welcome" />
              </div>
              <div className={styles.welcome_mobile_image}>
                <Image src={WelcomeMobileImag} alt="welcome" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ContactTutorModal />
      <FindTutorModal />
      <SuccessModal />
    </>
  );
};

export default WelcomeSection;
