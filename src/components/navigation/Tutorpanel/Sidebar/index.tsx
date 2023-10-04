import React, { useContext } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";

import LogoImage from "@/assets/images/tutorpanel/logo.png";
import FooterImage from "@/assets/images/tutorpanel/sidebar/sidebar-footer.png";
import DashboardIcon from "@/assets/images/tutorpanel/sidebar/dashboard.svg";
import DashboardSelectedIcon from "@/assets/images/tutorpanel/sidebar/dashboard-selected.svg";
import JobIcon from "@/assets/images/tutorpanel/sidebar/job.svg";
import JobSelectedIcon from "@/assets/images/tutorpanel/sidebar/job-selected.svg";
import ProfileIcon from "@/assets/images/tutorpanel/sidebar/profile.svg";
import TimesheetIcon from "@/assets/images/tutorpanel/sidebar/timesheet.svg";
import TimesheetSelectedIcon from "@/assets/images/tutorpanel/sidebar/timesheet-selected.svg";
import PaidIcon from "@/assets/images/tutorpanel/sidebar/paid.svg";
import PaidSelectedIcon from "@/assets/images/tutorpanel/sidebar/paid-selected.svg";

const RouteItem = ({ item }) => {
  const route = useRouter();
  return (
    <a
      onClick={() => route.push(item.path)}
      className={clsx({
        [styles.selected]: route.pathname === item.path,
      })}
    >
      {route.pathname === item.path ? (
        <Image src={item.selectedIcon} />
      ) : (
        <Image src={item.icon} />
      )}
      <label>{item.label}</label>
    </a>
  );
};

const Sidebar = () => {
  const tutorPanelRoutes = [
    {
      path: "/tutorpanel/dashboard",
      label: "Dashboard",
      icon: DashboardIcon,
      selectedIcon: DashboardSelectedIcon,
    },
    {
      path: "/tutorpanel/jobs",
      label: "Open Jobs",
      icon: JobIcon,
      selectedIcon: JobSelectedIcon,
    },
    {
      path: "/tutorpanel/profile",
      label: "My Profile",
      icon: ProfileIcon,
      selectedIcon: ProfileIcon,
    },
    {
      path: "/tutorpanel/timesheets",
      label: "Timesheets",
      icon: TimesheetIcon,
      selectedIcon: TimesheetSelectedIcon,
    },
    {
      path: "/tutorpanel/getpaid",
      label: "Get Paid",
      icon: PaidIcon,
      selectedIcon: PaidSelectedIcon,
    },
  ];
  const studentPanelRoutes = [
    {
      path: "/studentpanel/dashboard",
      label: "Dashboard",
      icon: DashboardIcon,
      selectedIcon: DashboardSelectedIcon,
    },
    {
      path: "/studentpanel/timesheets",
      label: "Timesheets",
      icon: TimesheetIcon,
      selectedIcon: TimesheetSelectedIcon,
    },
  ];
  const { sidebarCollapsed, setSidebarCollapsed } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const route = useRouter();
  return (
    <>
      <div
        className={clsx(styles.sidebar, {
          [styles.collapsed]: sidebarCollapsed,
        })}
      >
        <div className={styles.logo_image}>
          <Image src={LogoImage} />
        </div>
        <div className={styles.links}>
          {route.pathname.includes("/tutorpanel")
            ? tutorPanelRoutes.map((item, index) => (
                <RouteItem item={item} key={index} />
              ))
            : studentPanelRoutes.map((item, index) => (
                <RouteItem item={item} key={index} />
              ))}
        </div>
        <div className={styles.footerImage}>
          <Image src={FooterImage} />
        </div>
      </div>
      <div
        className={clsx(styles.sidebar_background, {
          [styles.show]: sidebarCollapsed,
        })}
        onClick={() => setSidebarCollapsed(true)}
      ></div>
    </>
  );
};

export default Sidebar;
