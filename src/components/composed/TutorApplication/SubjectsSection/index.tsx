import React, { useState, FC, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import clsx from "clsx";
import { useSessionStorage } from "usehooks-ts";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";

import ArrowLeftIcon from "@/assets/images/tutor-application/arrow-left.svg";

interface ISubjectField {
  item: string;
  value: string[];
  setValue: (value: string[]) => void;
}

interface ISubjectSection {
  scrollToTop: () => void;
}

const SubjectField: FC<ISubjectField> = ({ item, value, setValue }) => {
  const [selected, setSelected] = useState(false);
  const handleClick = () => {
    if (!!value) {
      if (value.indexOf(item) !== -1) {
        const newArray = value.filter((str) => str !== item);
        setValue(newArray);
      } else {
        console.log("click here");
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

const SubjectSection: FC<ISubjectSection> = ({ scrollToTop }) => {
  const router = useRouter();
  const [newTutorData, setNewTutorData] = useSessionStorage(
    "new-tutor",
    undefined
  );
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
  const kEvents = ["CogAT", "ISEE", "MAP", "SHSAT", "SSAT"];
  const highSchoolExams = [
    "ASVAB",
    "GED",
    "HSPT",
    "IB",
    "ISEE",
    "SHSAT",
    "SSAT",
    "TACHS",
  ];
  const appExams = [
    "AP Biology Exam",
    "AP Calculus Exam",
    "AP Chemistry Exam",
    "AP Computer Science Exam",
    "AP French Exam",
    "AP History Exam",
    "AP Human Geography Exam",
    "AP Macroeconomics Exam",
    "AP Physics Exam",
    "AP Microeconomics Exam",
    "AP Spanish Exam",
    "AP Statistics Exam",
    "AP US History Exam",
    "AP World History Exam",
  ];
  const certifications = [
    "Bar",
    "CPA",
    "Finance",
    "CAIA",
    "CFA",
    "CFP",
    "Medical",
    "NCLEX",
    "NMLS",
    "PMP",
    "Praxis",
    "Real Estate License",
    "Securities",
    "SIE",
    "Series 7",
    "Series 65",
  ];
  const collegeExams = ["ACT", "SAT"];
  const gradeLevelExams = ["PCAT", "MCAT", "LSAT", "GMAT", "DAT"];
  const [gradeLevel, setGradeLevel] = useState(newTutorData?.gradeLevel);
  const [middlSchool, setMiddleSchool] = useState(newTutorData?.middlSchool);
  const [mathmatic, setMathmatic] = useState(newTutorData?.mathmatic);
  const [science, setScience] = useState(newTutorData?.science);
  const [history, setHistory] = useState(newTutorData?.history);
  const [business, setBusiness] = useState(newTutorData?.business);
  const [humanity, setHumanity] = useState(newTutorData?.humanity);
  const [learningDifference, setLearningDifference] = useState(
    newTutorData?.learningDifference
  );
  const [teach, setTeach] = useState(newTutorData?.teach);
  const [appLevel, setAppLevel] = useState(newTutorData?.appLevel);
  const [kEvent, setKEvent] = useState(newTutorData?.kEvent);
  const [highSchoolExam, setHighSchoolExam] = useState(
    newTutorData?.highSchoolExam
  );
  const [appExam, setAppExam] = useState(newTutorData?.appExam);
  const [collegeExam, setCollegeExam] = useState(newTutorData?.collegeExam);
  const [gradeLevelExam, setGradeLevelExam] = useState(
    newTutorData?.gradeLevelExam
  );
  const [certification, setCertification] = useState(
    newTutorData?.certification
  );

  useEffect(() => {
    setNewTutorData({
      ...newTutorData,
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
      kEvent,
      highSchoolExam,
      appExam,
      collegeExam,
      gradeLevelExam,
      certification,
    });
  }, [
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
    kEvent,
    highSchoolExam,
    appExam,
    collegeExam,
    gradeLevelExam,
    certification,
  ]);
  return (
    <div className={styles.subject_page}>
      <h2>Choose subjects.</h2>
      <div className={styles.subject_group}>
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
            <SubjectField item={item} value={business} setValue={setBusiness} />
          ))}
        </div>
        <label>Humanities</label>
        <div className={styles.subjects_wrap}>
          {humanities.map((item) => (
            <SubjectField item={item} value={humanity} setValue={setHumanity} />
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
            <SubjectField item={item} value={appLevel} setValue={setAppLevel} />
          ))}
        </div>
        <h2 className={styles.test_preparations}>Test Preparations</h2>
        <label>K-8 Exams</label>
        <div className={styles.subjects_wrap}>
          {kEvents.map((item) => (
            <SubjectField item={item} value={kEvent} setValue={setKEvent} />
          ))}
        </div>
        <label>High School Exams</label>
        <div className={styles.subjects_wrap}>
          {highSchoolExams.map((item) => (
            <SubjectField
              item={item}
              value={highSchoolExam}
              setValue={setHighSchoolExam}
            />
          ))}
        </div>
        <label>AP Exams</label>
        <div className={styles.subjects_wrap}>
          {appExams.map((item) => (
            <SubjectField item={item} value={appExam} setValue={setAppExam} />
          ))}
        </div>
        <label>College Entrance Exams</label>
        <div className={styles.subjects_wrap}>
          {collegeExams.map((item) => (
            <SubjectField
              item={item}
              value={collegeExam}
              setValue={setCollegeExam}
            />
          ))}
        </div>
        <label>Graduate Level Exam</label>
        <div className={styles.subjects_wrap}>
          {gradeLevelExams.map((item) => (
            <SubjectField
              item={item}
              value={gradeLevelExam}
              setValue={setGradeLevelExam}
            />
          ))}
        </div>
        <label>Certifications and Licenses</label>
        <div className={styles.subjects_wrap}>
          {certifications.map((item) => (
            <SubjectField
              item={item}
              value={certification}
              setValue={setCertification}
            />
          ))}
        </div>
      </div>
      <div className={styles.button_wrap}>
        <Button
          theme="white"
          onClick={() => {
            router.push("/tutor-application/tutoring-experience");
            scrollToTop();
          }}
        >
          <Image src={ArrowLeftIcon} />
          Back
        </Button>
        <Button
          onClick={() => {
            router.push("/tutor-application/profile");
            scrollToTop();
          }}
        >
          Next Step
        </Button>
      </div>
    </div>
  );
};

export default SubjectSection;
