import React, { useState, FC } from "react";
import Image from "next/image";
import { default as MUIDialog } from "@mui/material/Dialog";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";

import ArrowRightIcon from "@/assets/images/tutorpanel/arrow-right-color.svg";

interface IData {
  _id?: string;
  address?: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  credit?: string;
  status?: string;
  students?: any;
  created_at?: string;
  notes?: any;
}

interface IStudentRow {
  data: IData;
  setOpen: (value: boolean) => void;
  setSendLinkModalOpened: (value: boolean) => void;
}

interface IStudentsForOnlineSessionModal {
  open: boolean;
  setOpen: (value: boolean) => void;
  setSendLinkModalOpened: (value: boolean) => void;
}

const StudentRow: FC<IStudentRow> = ({
  data,
  setOpen,
  setSendLinkModalOpened,
}) => {
  return (
    <div className={styles.studet_row}>
      <div className={styles.name}>
        {data.first_name} {data.last_name}
      </div>
      <div className={styles.phone_number}>{data.phone_number}</div>
      <div className={styles.grade}>{data.students[0].grade_level}</div>
      <div className={styles.subjects}>
        {data.students[0].subject.map((item: string) => (
          <React.Fragment key={item}>{item}, </React.Fragment>
        ))}
      </div>
      <Button
        onClick={() => {
          setOpen(false);
          setSendLinkModalOpened(true);
        }}
      >
        <Image src={ArrowRightIcon} />
        <label>Send</label>
      </Button>
    </div>
  );
};

const StudentsForOnlineSessionModal: FC<IStudentsForOnlineSessionModal> = ({
  open,
  setOpen,
  setSendLinkModalOpened,
}) => {
  const onClose = () => {
    setOpen(false);
  };
  const students = [
    {
      email: "sarah.johnson@example.com",
      first_name: "Sarah",
      last_name: "Johnson",
      phone_number: "(555) 123-4567",
      students: [
        {
          grade_level: 10,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "ethan.smith@example.com",
      first_name: "Ethan",
      last_name: "Smith",
      phone_number: "(555) 987-6543",
      students: [
        {
          grade_level: 9,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "olivia.williams@example.com",
      first_name: "Olivia",
      last_name: "Williams",
      phone_number: "(555) 123-4567",
      students: [
        {
          grade_level: 11,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "liam.brown@example.com",
      first_name: "Liam",
      last_name: "Brown",
      phone_number: "(555) 222-3333",
      students: [
        {
          grade_level: 12,
          subject: ["Biology", "Physics"],
        },
      ],
    },
    {
      email: "ava.davis@example.com",
      first_name: "Ava",
      last_name: "Davis",
      phone_number: "(555) 123-4567",
      students: [
        {
          grade_level: 10,
          subject: ["Biology", "Physics"],
        },
      ],
    },
  ];
  return (
    <MUIDialog
      open={open}
      onClose={onClose}
      className={styles.select_student_modal}
    >
      <div className={styles.dialog_content}>
        <h2>Select Student For Online Session</h2>
        <div className={styles.students}>
          {students.map((item, index) => (
            <StudentRow
              key={index}
              data={item}
              setOpen={setOpen}
              setSendLinkModalOpened={setSendLinkModalOpened}
            />
          ))}
        </div>
      </div>
    </MUIDialog>
  );
};

export default StudentsForOnlineSessionModal;
