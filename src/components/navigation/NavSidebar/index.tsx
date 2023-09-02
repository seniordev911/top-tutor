import React, { useState, FC } from "react";
import Image from "next/image";
import { Collapse } from "react-collapse";
import { AiOutlineRight, AiOutlineDown } from "react-icons/ai";
import clsx from "clsx";

import styles from "./index.module.scss";

import SidebarLogoImage from "@/assets/images/sidebar-logo.png";
import { APP_ROUTES } from "@/config/routes";
import { RouteType } from "@/config/types";

interface ICollapseItem {
  data: RouteType;
  deepLevel: number;
}

interface INavSidebar {
  navMenuCollapsed: boolean;
  setNavMenuCollapsed: (value: boolean) => void;
}

const CollapseItem: FC<ICollapseItem> = ({ data, deepLevel }) => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div
      className={clsx(styles.collapse_item, {
        [styles.level1]: deepLevel === 1,
        [styles.level2]: deepLevel === 2,
        [styles.level3]: deepLevel === 3,
        [styles.level4]: deepLevel === 4,
      })}
    >
      <div
        className={styles.label_wrap}
        onClick={() => setCollapsed(!collapsed)}
      >
        <p>{data.label}</p>
        {data.subjectMenu ? (
          collapsed ? (
            <AiOutlineDown />
          ) : (
            <AiOutlineRight />
          )
        ) : (
          <></>
        )}
      </div>
      {data.subjectMenu ? (
        <Collapse isOpened={collapsed}>
          <div className={styles.sub_routes}>
            {data.subjectMenu.map((item, index) => (
              <CollapseItem data={item} deepLevel={deepLevel + 1} key={index} />
            ))}
          </div>
        </Collapse>
      ) : (
        <></>
      )}
    </div>
  );
};

const NavSidebar: FC<INavSidebar> = ({
  navMenuCollapsed,
  setNavMenuCollapsed,
}) => {
  return (
    <>
      <div
        className={clsx(styles.nav_side_bar, {
          [styles.collpased]: navMenuCollapsed === true,
        })}
      >
        <Image src={SidebarLogoImage} alt="logo" />
        <div className={styles.routes}>
          {APP_ROUTES.map((item, index) => (
            <CollapseItem data={item} deepLevel={1} key={index} />
          ))}
        </div>
      </div>
      <div
        className={clsx(styles.sidebar_background, {
          [styles.show]: navMenuCollapsed === true,
        })}
        onClick={() => setNavMenuCollapsed(true)}
      ></div>
    </>
  );
};

export default NavSidebar;
