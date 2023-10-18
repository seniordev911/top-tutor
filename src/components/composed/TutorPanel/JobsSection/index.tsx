import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import getConfig from "next/config";
import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import JobItem from "@/components/based/JobItem";

const JobsSection = () => {
  const { publicRuntimeConfig } = getConfig();
  const { searchValue, tutorBasicInfo } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    const jobStatus = "Open";
    if (searchValue !== "") {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/job/getjobs/${jobStatus}/${searchValue}/application`
        )
        .then((res) => {
          console.log(res, "res from getting job list");
          setJobs(res.data.jobs);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      console.log(searchValue, "here");
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/job/getlatestjobs/${jobStatus}/application`
        )
        .then((res) => {
          console.log(res, "res from getting job list");
          setJobs(res.data.jobs);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [searchValue]);
  const handleClickApply = (jobId) => {
    const formData = {
      tutorId: tutorBasicInfo.id,
      jobId: jobId,
    };
    axios
      .post(
        `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/job/applyjob`,
        formData
      )
      .then((res) => {
        console.log(res, "res apply job");
        toast.success("Apply Job Successfully.", {
          position: toast.POSITION.TOP_RIGHT,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          theme: "colored",
        });
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <div className={styles.jobs_section}>
        <h2>Open Jobs</h2>
        <div className={styles.jobs}>
          {jobs.map((item, index) => (
            <JobItem
              key={index}
              data={item}
              className={styles.job_item}
              onClickApply={handleClickApply}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default JobsSection;
