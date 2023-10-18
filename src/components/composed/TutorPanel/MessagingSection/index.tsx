import React, { useState, ChangeEvent, KeyboardEvent } from "react";
import Image from "next/image";
import clsx from "clsx";
import { useWindowSize } from "usehooks-ts";

import styles from "./index.module.scss";

import AdminImage from "@/assets/images/tutorpanel/header/admin.png";
import Person1Image from "@/assets/images/tutorpanel/message/person1.png";
import Person2Image from "@/assets/images/tutorpanel/message/person2.png";
import Person3Image from "@/assets/images/tutorpanel/message/person3.png";
import Person4Image from "@/assets/images/tutorpanel/message/person4.png";
import Person5Image from "@/assets/images/tutorpanel/message/person5.png";
import Person6Image from "@/assets/images/tutorpanel/message/person6.png";
import Person7Image from "@/assets/images/tutorpanel/message/person7.png";
import Person8Image from "@/assets/images/tutorpanel/message/person8.png";
import Person9Image from "@/assets/images/tutorpanel/message/person9.png";
import Person10Image from "@/assets/images/tutorpanel/message/person10.png";
import Person11Image from "@/assets/images/tutorpanel/message/person11.png";
import Person12Image from "@/assets/images/tutorpanel/message/person12.png";
import Person13Image from "@/assets/images/tutorpanel/message/person13.png";
import Person14Image from "@/assets/images/tutorpanel/message/person14.png";
import Person15Image from "@/assets/images/tutorpanel/message/person15.png";
import Person16Image from "@/assets/images/tutorpanel/message/person16.png";
import CallImage from "@/assets/images/tutorpanel/message/call.png";
import VideoCallImage from "@/assets/images/tutorpanel/message/video-call.png";
import DoubleCheckIcon from "@/assets/images/tutorpanel/message/double-check.svg";
import HappyIcon from "@/assets/images/tutorpanel/message/happy.svg";
import LinkIcon from "@/assets/images/tutorpanel/message/link.svg";
import ArrowLeftIcon from "@/assets/images/tutor-application/arrow-left.svg";

const MessagingSection = () => {
  const { width } = useWindowSize();
  const users = [
    {
      photo: Person1Image,
      name: "Jackson Dav",
      unreadMessage: 0,
    },
    {
      photo: Person2Image,
      name: "Sammy Raza",
      unreadMessage: 3,
    },
    {
      photo: Person3Image,
      name: "Razaan",
      unreadMessage: 0,
    },
    {
      photo: Person4Image,
      name: "Harb Usama",
      unreadMessage: 0,
    },
    {
      photo: Person5Image,
      name: "Hadiii",
      unreadMessage: 0,
    },
    {
      photo: Person6Image,
      name: "Saym Rehman",
      unreadMessage: 0,
    },
    {
      photo: Person7Image,
      name: "Daud",
      unreadMessage: 0,
    },
    {
      photo: Person8Image,
      name: "Hood",
      unreadMessage: 0,
    },
    {
      photo: Person9Image,
      name: "Alya",
      unreadMessage: 0,
    },
    {
      photo: Person10Image,
      name: "Adam",
      unreadMessage: 0,
    },
    {
      photo: Person11Image,
      name: "Khizar",
      unreadMessage: 0,
    },
    {
      photo: Person12Image,
      name: "Safwan",
      unreadMessage: 0,
    },
    {
      photo: Person13Image,
      name: "Jack Thomas",
      unreadMessage: 0,
    },
    {
      photo: Person14Image,
      name: "Dylan Obrien",
      unreadMessage: 0,
    },
    {
      photo: Person15Image,
      name: "Olivia Stone",
      unreadMessage: 0,
    },
    {
      photo: Person16Image,
      name: "Rose Merry",
      unreadMessage: 0,
    },
  ];
  const [message, setMessage] = useState<string>("");
  const [inputHeight, setInputHeight] = useState<string>("auto");
  const [currentChatUser, setCurrentChatUser] = useState<string>("Jackson Dav");
  const [openedDirectMessage, setOpenedDirectMessage] =
    useState<boolean>(false);

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    autoResize(e.target);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const autoResize = (element: HTMLTextAreaElement) => {
    element.style.height = "auto";
    element.style.height = element.scrollHeight + "px";
    // setInputHeight(element.style.height);
  };

  const sendMessage = () => {
    console.log(message, "message");
    setMessage("");
    setInputHeight("auto");
  };
  return (
    <div className={styles.messaging_section}>
      <h2 className={clsx({ [styles.hidden]: !openedDirectMessage })}>
        <button onClick={() => setOpenedDirectMessage(false)}>
          <Image src={ArrowLeftIcon} />
        </button>
        Physics Tutor
      </h2>
      <div className={styles.section_inner}>
        {width > 980 || openedDirectMessage ? (
          <div className={styles.message_main}>
            <div className={styles.header}>
              <div className={styles.person_info}>
                <Image src={Person1Image} alt="person" />
                <label>Jackson Dav</label>
              </div>
              <div className={styles.button_wrap}>
                <button>
                  <Image src={CallImage} alt="call" />
                </button>
                <button>
                  <Image src={VideoCallImage} alt="video-call" />
                </button>
              </div>
            </div>
            <div className={styles.main_chat}>
              <div className={styles.date_wrap}>
                <div className={styles.date}>Today</div>
              </div>
              <div className={styles.chat_list}>
                <div className={styles.send_message_wrap}>
                  <div className={styles.message}>
                    <p>
                      Hello Jackson! I hope this message finds you well. I'm
                      reaching out to you because we're looking to hire a tutor
                      for our website. We noticed that you have expertise in
                      History, Math, and Arts. Are you available and interested
                      in this opportunity?
                    </p>
                    <span>
                      12:15 PM <Image src={DoubleCheckIcon} alt="check" />
                    </span>
                  </div>
                  <div className={styles.photo}>
                    <Image src={AdminImage} alt="admin" />
                  </div>
                </div>
                <div className={styles.receive_message_wrap}>
                  <div className={styles.photo}>
                    <Image src={Person1Image} alt="person" />
                  </div>
                  <div className={styles.message}>
                    <p>
                      Hi there! I appreciate the offer. I'm definitely
                      interested. Could you please provide me with more details
                      about the tutoring position and how everything works on
                      your website?
                    </p>
                    <span>
                      12:18 PM <Image src={DoubleCheckIcon} alt="check" />
                    </span>
                  </div>
                </div>
                <div className={styles.send_message_wrap}>
                  <div className={styles.message}>
                    <p>
                      Of course, Jackson! We're creating an online platform
                      where students can connect with tutors for various
                      subjects. As a tutor, you'll be responsible for offering
                      one-on-one sessions in History, Math, and Arts. We're
                      thinking of an hourly rate for the sessions. Do you have
                      an idea of what your hourly rate would be for each
                      subject?
                    </p>
                    <span>
                      12:20 PM <Image src={DoubleCheckIcon} alt="check" />
                    </span>
                  </div>
                  <div className={styles.photo}>
                    <Image src={AdminImage} alt="admin" />
                  </div>
                </div>
                <div className={styles.receive_message_wrap}>
                  <div className={styles.photo}>
                    <Image src={Person1Image} alt="person" />
                  </div>
                  <div className={styles.message}>
                    <p>
                      Thanks for clarifying. In terms of hourly rates, it would
                      depend on the subject. For History and Math, I usually
                      charge $40 per hour given the complexity. Since Arts
                      requires more materials and preparation, I usually charge
                      $50 per hour for that subject. Are these rates in line
                      with what you were thinking?
                    </p>
                    <span>
                      12:20 PM <Image src={DoubleCheckIcon} alt="check" />
                    </span>
                  </div>
                </div>
                <div className={styles.send_message_wrap}>
                  <div className={styles.message}>
                    <p>
                      That sounds reasonable, Jackson. We believe in fair
                      compensation for our tutors' expertise. Would you be
                      available to provide maybe 10 hours of tutoring per week?
                      We can adjust the schedule based on your availability.
                    </p>
                    <span>
                      12:21 PM <Image src={DoubleCheckIcon} alt="check" />
                    </span>
                  </div>
                  <div className={styles.photo}>
                    <Image src={AdminImage} alt="admin" />
                  </div>
                </div>
              </div>
              <div className={styles.chat_input}>
                <Image src={HappyIcon} alt="happy" />
                <div className={styles.message_input_container}>
                  <textarea
                    id="message-input"
                    rows={1}
                    placeholder="Type a message..."
                    value={message}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    style={{ height: inputHeight }}
                  />
                </div>
                <Image src={LinkIcon} alt="link" />
              </div>
            </div>
          </div>
        ) : (
          <></>
        )}
        {width > 980 || !openedDirectMessage ? (
          <div className={styles.user_list}>
            <div className={styles.title}>Messages</div>
            {users.map((item, index) => (
              <div
                className={clsx(styles.user, {
                  [styles.selected]: item.name === currentChatUser,
                })}
                key={index}
                onClick={() => {
                  setCurrentChatUser(item.name);
                  setOpenedDirectMessage(true);
                }}
              >
                <Image src={item.photo} alt="user" />
                <p>{item.name}</p>
                {item.unreadMessage === 0 ? (
                  <></>
                ) : (
                  <div className={styles.unread_message}>
                    {item.unreadMessage}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default MessagingSection;
