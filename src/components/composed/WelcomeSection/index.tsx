import React, { FC, ReactNode, useEffect, useState, useContext } from "react";
import Image from "next/image";
import clsx from "clsx";
import CreatableSelect from "react-select/creatable";
import axios from "axios";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";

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
}

const WelcomeSection: FC<IWelccomeSection> = ({
  title,
  description,
  pageType,
}) => {
  const {
    zipcode,
    subject,
    test,
    setCity,
    setState,
    setZipcode,
    setSubject,
    setTest,
  } = useContext(AppContext) as AppContextType;
  const router = useRouter();
  const [contactTutorModalOpened, setContactTutorModalOpened] =
    useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const onClickFindTutor = () => {
    if (pageType === "home") {
      console.log(selectedOption, "selected option");
      if (selectedOption?.value) {
        if (selectedOption.value.type === "SUBJECT") {
          setSubject(selectedOption.value.name);
          router.push(`subject/${selectedOption.value.name}`);
        } else if (selectedOption.value.type === "TEST") {
          setTest(selectedOption.value.name);
          router.push(`test/${selectedOption.value.name}`);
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

  return (
    <>
      <div className={styles.welcome_section}>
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
      <ContactTutorModal
        open={contactTutorModalOpened}
        setContactTutorModalOpened={setContactTutorModalOpened}
      />
      <FindTutorModal />
      <SuccessModal />
    </>
  );
};

export default WelcomeSection;
