import React, { useEffect, useState, FC } from "react";
import ReactSlider from "react-slider";
import Image from "next/image";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import { useSessionStorage } from "usehooks-ts";
import NoSSR from "react-no-ssr";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import CheckBox from "@/components/based/Checkbox";
import InputField from "@/components/based/InputField";
import Button from "@/components/based/Button";
import AutoAddressInputField from "@/components/based/AutoAddressInputField";

import ArrowLeftIcon from "@/assets/images/tutor-application/arrow-left.svg";

interface IExperienceSection {
  scrollToTop: () => void;
}

const ExperienceSection: FC<IExperienceSection> = ({ scrollToTop }) => {
  const router = useRouter();
  const [newTutorData, setNewTutorData] = useSessionStorage(
    "new-tutor",
    undefined
  );
  const [wentCollege, setWentCollege] = useState(newTutorData?.wentCollege);
  const [college, setCollege] = useState(newTutorData?.college);
  const [gpa, setGpa] = useState(newTutorData?.gpa);
  const [takeSat, setTakeSat] = useState(newTutorData?.takeSat);
  const [satScore, setSatScore] = useState(newTutorData?.satScore);
  const [experienceYear, setExperienceYear] = useState(
    newTutorData?.experienceYear
  );
  const [agreePersonTutoring, setAgreePersonTutoring] = useState(
    newTutorData?.agreePersonTutoring
  );
  const [agreeOnlineTutoring, setAgreeOnlineTutoring] = useState(
    newTutorData?.agreeOnlineTutoring
  );

  const handleClickNext = () => {
    if (
      wentCollege === undefined ||
      takeSat === undefined ||
      agreePersonTutoring === undefined ||
      agreeOnlineTutoring === undefined
    ) {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else if (
      (wentCollege === true && !college) ||
      (wentCollege === true && !gpa) ||
      (takeSat === true && !satScore)
    ) {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else {
      router.push("/tutor-application/subjects");
      scrollToTop();
    }
  };

  useEffect(() => {
    setNewTutorData({
      ...newTutorData,
      wentCollege,
      college,
      gpa,
      takeSat,
      satScore,
      experienceYear,
      agreePersonTutoring,
      agreeOnlineTutoring,
    });
  }, [
    wentCollege,
    college,
    gpa,
    takeSat,
    satScore,
    experienceYear,
    agreePersonTutoring,
    agreeOnlineTutoring,
  ]);

  console.log(wentCollege, "wentCollege");

  return (
    <div className={styles.toturing_experience}>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <h2>
        Tell Us About <br /> Your Tutoring Experience.
      </h2>
      <div className={styles.input_group}>
        <label>Did you go to College? </label>
        <div className={styles.checkbox_group}>
          <CheckBox label="Yes" value={wentCollege} setValue={setWentCollege} />
          <CheckBox label="No" value={wentCollege} setValue={setWentCollege} />
        </div>
        <NoSSR>
          {wentCollege ? (
            <>
              <label>Which college did you go to?</label>
              <AutoAddressInputField
                className={styles.address_input_field}
                value={college}
                setValue={setCollege}
                type="college"
              />
              <label>What was your average GPA?</label>
              <InputField
                className={styles.input_field}
                value={gpa}
                setValue={setGpa}
              />
            </>
          ) : (
            <></>
          )}
        </NoSSR>
        <label>Did you take the SAT or ACT?</label>
        <div className={styles.checkbox_group}>
          <CheckBox label="Yes" value={takeSat} setValue={setTakeSat} />
          <CheckBox label="No" value={takeSat} setValue={setTakeSat} />
        </div>
        <NoSSR>
          {takeSat ? (
            <InputField
              className={styles.input_field}
              placeholder="Enter your Scores"
              value={satScore}
              setValue={setSatScore}
            />
          ) : (
            <></>
          )}
        </NoSSR>
        <label>How many years of Tutoring experience do you have?</label>
        <div className={styles.experience_wrap}>
          <ReactSlider
            className={styles.horizontal_slider}
            thumbClassName={styles.thumb}
            value={experienceYear}
            max={30}
            onChange={(newValue: number) => setExperienceYear(newValue)}
          />
          <p>{experienceYear === 30 ? "30+" : experienceYear} Years</p>
        </div>
        <label>
          Are you interested in In-Person Tutoring within your area?
        </label>
        <div className={styles.checkbox_group}>
          <CheckBox
            label="Yes"
            value={agreePersonTutoring}
            setValue={setAgreePersonTutoring}
          />
          <CheckBox
            label="No"
            value={agreePersonTutoring}
            setValue={setAgreePersonTutoring}
          />
        </div>
        <label>Are you interested in Online Tutoring?</label>
        <div className={styles.checkbox_group}>
          <CheckBox
            label="Yes"
            value={agreeOnlineTutoring}
            setValue={setAgreeOnlineTutoring}
          />
          <CheckBox
            label="No"
            value={agreeOnlineTutoring}
            setValue={setAgreeOnlineTutoring}
          />
        </div>
      </div>
      <div className={styles.button_wrap}>
        <Button
          theme="white"
          onClick={() => {
            router.push("/tutor-application/general-information");
            scrollToTop();
          }}
        >
          <Image src={ArrowLeftIcon} />
          Back
        </Button>
        <Button onClick={handleClickNext}>Next Step</Button>
      </div>
    </div>
  );
};

export default ExperienceSection;
