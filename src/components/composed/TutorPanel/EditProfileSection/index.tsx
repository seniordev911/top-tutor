import React, { useContext, useState, useEffect, FC } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import getConfig from "next/config";
import clsx from "clsx";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import isEmail from "validator/lib/isEmail";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import Button from "@/components/based/Button";
import Checkbox from "@/components/based/Checkbox";
import InputField from "@/components/based/InputField";
import AutoAddressInputField from "@/components/based/AutoAddressInputField";

import BackgroundImage from "@/assets/images/tutorpanel/profile/profile-background.png";
import UserPhoto from "@/assets/images/tutorpanel/profile/photo.png";
import CameraIcon from "@/assets/images/tutor-application/camera.svg";
import CameraLineIcon from "@/assets/images/tutorpanel/profile/camera-line.svg";

interface ISubjectField {
  item: string;
  value: string[];
  setValue: (value: string[]) => void;
}

const SubjectField: FC<ISubjectField> = ({ item, value, setValue }) => {
  const [selected, setSelected] = useState(false);

  const handleClick = () => {
    if (!!value) {
      if (value.indexOf(item) !== -1) {
        const newArray = value.filter((str) => str !== item);
        setValue(newArray);
      } else {
        setValue([...value, item]);
      }
    } else {
      setValue([item]);
    }
  };
  useEffect(() => {
    if (!!value) {
      if (value.indexOf(item) !== -1) {
        setSelected(true);
      } else setSelected(false);
    } else {
      setSelected(false);
    }
  }, [item, value]);
  return (
    <div
      className={clsx(styles.subject, {
        [styles.selected]: selected,
      })}
      key={item}
      onClick={handleClick}
    >
      {item}
    </div>
  );
};

const EditProfileSection = () => {
  const router = useRouter();
  const { publicRuntimeConfig } = getConfig();
  const { tutorBasicInfo } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const gradeLevels = [
    "Early Childhood Education",
    "Grades 1-5",
    "Grades 6-8",
    "Highschool",
    "College",
  ];
  const middleschools = [
    "English",
    "Math",
    "Phonics",
    "Reading",
    "Study Skills",
    "Writing",
  ];
  const mathmatics = [
    "Calculus",
    "Algebra",
    "College Math",
    "Common Core Math",
    "Geometry",
    "Elementary School Math",
    "High School Math",
    "Middle School Math",
    "Pre-Calculus",
    "Trigonometry",
    "Statistics",
  ];
  const sciences = [
    "Anatomy",
    "Biology",
    "Chemistry",
    "Organic Chemistry",
    "Physiology",
    "Physical Chemistry",
    "Physics",
  ];
  const histories = [
    "US History",
    "World History",
    "European History",
    "African History",
    "Latin American History",
  ];
  const businessList = [
    "Accounting",
    "Business Calculus",
    "Economics",
    "Finance",
    "MBA",
    "Marketing",
    "Microsoft Excel",
    "Supply Chain Management",
  ];
  const humanities = ["Essay Editing", "Law", "Literature", "Theology"];
  const learningDifferences = [
    "ADD & ADHD",
    "Autism",
    "Dyslexia",
    "Learning Disabilities",
    "Sign Language",
    "Special Education",
  ];
  const teachies = [
    "AutoCAD",
    "C++",
    "Chemical Engineering",
    "Civil Engineering",
    "Java",
    "Computer Science",
    "Electrical Engineering",
    "Industrial Engineering",
    "Python",
    "HTML & CSS",
    "Materials Science & Engineering",
    "Mechanical Engineering",
    "Ruby",
    "SQL",
    "Thermodynamics",
  ];
  const appLevels = [
    "AP Biology",
    "AP Calculus",
    "AP Chemistry",
    "AP Computer Science",
    "AP French",
    "AP History",
    "AP Human Geography",
    "AP Macroeconomics",
    "AP Microeconomics",
    "AP Physics",
    "AP Spanish",
    "AP Statistics",
    "AP US History",
    "AP World History",
  ];
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [suggestAddressObject, setSuggestAddressObject] = useState({
    label: '',
    location: {
      lat: 0,
      lng: 0,
    },
  })
  const [address, setAddress] = useState("");
  const [lat, setLat] = useState(0);
  const [lng, setLng] = useState(0);
  const [personTutoring, setPersonTutoring] = useState(false);
  const [onlineTutoring, setOnlineTutoring] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [gradeLevel, setGradeLevel] = useState([]);
  const [middlSchool, setMiddleSchool] = useState([]);
  const [mathmatic, setMathmatic] = useState([]);
  const [science, setScience] = useState([]);
  const [history, setHistory] = useState([]);
  const [business, setBusiness] = useState([]);
  const [humanity, setHumanity] = useState([]);
  const [learningDifference, setLearningDifference] = useState([]);
  const [teach, setTeach] = useState([]);
  const [appLevel, setAppLevel] = useState([]);
  const hiddenPhotoFileInput = React.useRef(null);
  const [receivedPhoto, setReceivedPhoto] = useState("");
  //   const [sendPhotoData, setSendPhotoData] = useState<File>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<File>(null);
  const handleClick = (event) => {
    hiddenPhotoFileInput.current.click();
  };
  const hiddenBackgroundFileInput = React.useRef(null);
  const [receivedBackground, setReceivedBackground] = useState("");
  //   const [sendBackgroundData, setSendBackgroundData] = useState<File>(null);
  const [selectedBackground, setSelectedBackground] = useState<File>(null);
  const [isLoading, setIsLoading] = useState(false);
  const updateBackground = (event) => {
    hiddenBackgroundFileInput.current.click();
  };
  useEffect(() => {
    if (tutorBasicInfo?.id)
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/gettutor/${tutorBasicInfo?.id}`
        )
        .then((res) => {
          setReceivedPhoto(res.data.tutor.image);
          setReceivedBackground(res.data.tutor.background_image);
          setFirstName(res.data.tutor.first_name);
          setLastName(res.data.tutor.last_name);
          setAddress(res.data.tutor.address);
          setLat(res.data.tutor.lat);
          setLng(res.data.tutor.lng);
          setEmail(res.data.tutor.email);
          setPersonTutoring(res.data.tutor.agree_person_tutoring);
          setOnlineTutoring(res.data.tutor.agree_online_tutoring);
          setGradeLevel(res.data.tutor.grade_level);
          setMiddleSchool(res.data.tutor.middle_school);
          setMathmatic(res.data.tutor.mathmatic);
          setScience(res.data.tutor.science);
          setHistory(res.data.tutor.history);
          setBusiness(res.data.tutor.business);
          setHumanity(res.data.tutor.humanity);
          setLearningDifference(res.data.tutor.learning_difference);
          setTeach(res.data.tutor.teach);
          setAppLevel(res.data.tutor.app_level);
          setTitle(res.data.tutor.title);
          setDescription(res.data.tutor.description);
          setSuggestAddressObject({
            label: res.data.tutor.address,
            location: {
              lat: res.data.tutor.lat,
              lng: res.data.tutor.lng
            }
          })
        })
        .catch((err) => {
          console.log(err);
        });
  }, [tutorBasicInfo]);

  useEffect(() => {
    console.log(suggestAddressObject, "suggestAddressObject")
    setAddress(suggestAddressObject?.label);
    setLat(suggestAddressObject?.location?.lat);
    setLng(suggestAddressObject?.location?.lng);
  },[suggestAddressObject])

  const handleClickSave = () => {
    if (
      firstName === "" ||
      lastName === "" ||
      address === "" ||
      title === "" ||
      description === ""
    ) {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else if (!isEmail(email)) {
      toast.error("The email address is invalid.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else {
      const tutorData = {
        id: tutorBasicInfo?.id,
        firstName,
        lastName,
        email,
        address,
        lat,
        lng,
        personTutoring,
        onlineTutoring,
        title,
        description,
        gradeLevel,
        middlSchool,
        mathmatic,
        science,
        history,
        business,
        humanity,
        learningDifference,
        teach,
        appLevel,
      };
      const formData = new FormData();
      formData.append("photo", selectedPhoto);
      formData.append("background", selectedBackground);
      formData.append("tutorData", JSON.stringify(tutorData));
      setIsLoading(true);
      axios
        .post(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/edit`,
          formData
        )
        .then((res) => {
          setIsLoading(false);
          if (res.status === 200) {
            router.push("/tutorpanel/profile");
          }
        })
        .catch((err) => {
          console.log(err, "err");
          setIsLoading(false);
        });
    }
  };
  return (
    <div className={styles.edit_profile_section}>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <h2>Edit Profile</h2>
      <div className={styles.background_updating}>
        {selectedBackground ? (
          <img src={URL.createObjectURL(selectedBackground)} />
        ) : receivedBackground ? (
          <img src={receivedBackground} />
        ) : (
          <Image src={BackgroundImage} />
        )}
        <button onClick={updateBackground}>
          <Image src={CameraIcon} />
          Updating Background
        </button>
        <input
          type="file"
          style={{ display: "none" }}
          ref={hiddenBackgroundFileInput}
          width={200}
          height={200}
          name="myImage"
          onChange={(event) => {
            // setSendBackgroundData(event.target.files[0]);
            setSelectedBackground(event.target.files[0]);
          }}
        />
      </div>
      <div className={styles.photo_updating}>
        {selectedPhoto ? (
          <img src={URL.createObjectURL(selectedPhoto)} onClick={handleClick} />
        ) : receivedPhoto ? (
          <img src={receivedPhoto} onClick={handleClick} />
        ) : (
          <Image src={UserPhoto} onClick={handleClick} />
        )}
        <button onClick={handleClick}>
          <Image src={CameraLineIcon} />
        </button>
        <input
          type="file"
          style={{ display: "none" }}
          ref={hiddenPhotoFileInput}
          width={200}
          height={200}
          name="myImage"
          onChange={(event) => {
            // setSendPhotoData(event.target.files[0]);
            setSelectedPhoto(event.target.files[0]);
          }}
        />
      </div>
      <div className={styles.input_group}>
        <div className={styles.input_wrap}>
          <label>First Name</label>
          <InputField
            className={styles.input_field}
            value={firstName}
            setValue={setFirstName}
          />
        </div>
        <div className={styles.input_wrap}>
          <label>Last Name</label>
          <InputField
            className={styles.input_field}
            value={lastName}
            setValue={setLastName}
          />
        </div>
        <div className={styles.input_wrap}>
          <label>Email</label>
          <InputField
            className={styles.input_field}
            value={email}
            setValue={setEmail}
          />
        </div>
        <div className={styles.input_wrap}>
          <label>Address</label>
          <AutoAddressInputField
            className={styles.auto_addresss_field}
            value={suggestAddressObject}
            setValue={setSuggestAddressObject}
            type="detail"
          />
        </div>
        <div className={styles.checkbox_group}>
          <label>Tutoring Type</label>
          <div className={styles.checkbox_wrap}>
            <Checkbox
              label="In-Person Tutoring"
              value={personTutoring}
              setValue={setPersonTutoring}
            />
            <Checkbox
              label="Online Tutoring"
              value={onlineTutoring}
              setValue={setOnlineTutoring}
            />
          </div>
        </div>
        <div className={styles.title_wrap}>
          <label>Title</label>
          <InputField
            className={styles.input_field}
            value={title}
            setValue={setTitle}
          />
        </div>
        <div className={styles.description_wrap}>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className={styles.subjects_group}>
          <p>Teaching Subjects</p>
          <label>General Grade Levels</label>
          <div className={styles.subjects_wrap}>
            {gradeLevels.map((item) => (
              <SubjectField
                item={item}
                value={gradeLevel}
                setValue={setGradeLevel}
              />
            ))}
          </div>
          <label>Middle School</label>
          <div className={styles.subjects_wrap}>
            {middleschools.map((item) => (
              <SubjectField
                item={item}
                value={middlSchool}
                setValue={setMiddleSchool}
              />
            ))}
          </div>
          <label>Mathematics</label>
          <div className={styles.subjects_wrap}>
            {mathmatics.map((item) => (
              <SubjectField
                item={item}
                value={mathmatic}
                setValue={setMathmatic}
              />
            ))}
          </div>
          <label>Science</label>
          <div className={styles.subjects_wrap}>
            {sciences.map((item) => (
              <SubjectField item={item} value={science} setValue={setScience} />
            ))}
          </div>
          <label>History</label>
          <div className={styles.subjects_wrap}>
            {histories.map((item) => (
              <SubjectField item={item} value={history} setValue={setHistory} />
            ))}
          </div>
          <label>Business</label>
          <div className={styles.subjects_wrap}>
            {businessList.map((item) => (
              <SubjectField
                item={item}
                value={business}
                setValue={setBusiness}
              />
            ))}
          </div>
          <label>Humanities</label>
          <div className={styles.subjects_wrap}>
            {humanities.map((item) => (
              <SubjectField
                item={item}
                value={humanity}
                setValue={setHumanity}
              />
            ))}
          </div>
          <label>Learning Differences</label>
          <div className={styles.subjects_wrap}>
            {learningDifferences.map((item) => (
              <SubjectField
                item={item}
                value={learningDifference}
                setValue={setLearningDifference}
              />
            ))}
          </div>
          <label>Tech & Engineering</label>
          <div className={styles.subjects_wrap}>
            {teachies.map((item) => (
              <SubjectField item={item} value={teach} setValue={setTeach} />
            ))}
          </div>
          <label>AP Level </label>
          <div className={styles.subjects_wrap}>
            {appLevels.map((item) => (
              <SubjectField
                item={item}
                value={appLevel}
                setValue={setAppLevel}
              />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.button_wrap}>
        <Button
          theme="white"
          onClick={() => router.push("/tutorpanel/profile")}
        >
          Cancel
        </Button>
        <Button
          onClick={handleClickSave}
          disabled={isLoading}
          isLoading={isLoading}
        >
          Save
        </Button>
      </div>
    </div>
  );
};

export default EditProfileSection;
