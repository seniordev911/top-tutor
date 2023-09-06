import React, { FC, useState, useRef, useContext } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import clsx from "clsx";
import {
  ControlledMenu,
  MenuItem,
  SubMenu,
  useHover,
  useMenuState,
} from "@szhsin/react-menu";

import "@szhsin/react-menu/dist/index.css";
import "@szhsin/react-menu/dist/transitions/slide.css";

import styles from "./index.module.scss";

import { AppContext, AppContextType } from "@/context/AppContext";
import LogoImage from "@/assets/images/logo.png";
import ArrowBottomIcon from "@/assets/images/arrow-bottom.svg";
import HamburgerIcon from "@/assets/images/hamburger.svg";
import { APP_ROUTES } from "@/config/routes";
import { RouteType } from "@/config/types";

interface INavDropDown {
  list: RouteType[];
}

interface IHeader {
  navMenuCollapsed: boolean;
  setNavMenuCollapsed: (value: boolean) => void;
}

const NavDropdown: FC<INavDropDown> = ({ list }) => {
  const ref = useRef(null);

  const [menuState, toggle] = useMenuState({ transition: true });
  const { anchorProps, hoverProps } = useHover(menuState.state, toggle);
  const routes = list[0].subjectMenu;
  return (
    <div className={styles.nav_dropdown}>
      <div ref={ref} {...anchorProps} className={styles.top_label_wrap}>
        <label>{list[0].label}</label>{" "}
        <Image src={ArrowBottomIcon} alt="arrow icon" />
      </div>
      <ControlledMenu
        {...hoverProps}
        {...menuState}
        anchorRef={ref}
        onClose={() => toggle(false)}
      >
        {routes.map((item, index) => {
          if (item.subjectMenu)
            return (
              <SubMenu label={item.label} key={index}>
                {item.subjectMenu.map((subItem, subIndex) => {
                  if (subItem.subjectMenu)
                    return (
                      <SubMenu label={subItem.label} key={subIndex}>
                        {subItem.subjectMenu.map(
                          (subItemLevel2, subIndexLevel2) => (
                            <MenuItem key={subIndexLevel2}>
                              {subItemLevel2.label}
                            </MenuItem>
                          )
                        )}
                      </SubMenu>
                    );
                  else
                    return <MenuItem key={subIndex}>{subItem.label}</MenuItem>;
                })}
              </SubMenu>
            );
          else return <MenuItem key={index}>{item.label}</MenuItem>;
        })}
      </ControlledMenu>
    </div>
  );
};

const Header: FC<IHeader> = ({ navMenuCollapsed, setNavMenuCollapsed }) => {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [initialTouchY, setInitialTouchY] = useState(0);
  const { fixedPostion, setFixedPosition } = useContext(
    AppContext
  ) as AppContextType;
  const subjectRoutes = APP_ROUTES.filter((item) => item.label === "Subject");
  const testRoutes = APP_ROUTES.filter(
    (item) => item.label === "Test Preprations"
  );
  const cityRoutes = APP_ROUTES.filter(
    (item) => item.label === "Popular Cities"
  );
  const handleTouchStart = (event) => {
    setIsDragging(true);
    setInitialTouchY(event.touches[0].clientY);
  };
  const handleTouchMove = (event) => {
    if (isDragging) {
      const currentTouchY = event.touches[0].clientY;
      const newDragLength = currentTouchY - initialTouchY;
      if (newDragLength < -10) {
        setFixedPosition(false);
      }
    }
  };
  const handleTouchEnd = () => {
    setIsDragging(false);
  };
  return (
    <div
      className={clsx(styles.header, { [styles.fixed]: fixedPostion === true })}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.nav_bar}>
        <div className={styles.nav_bar_inner}>
          <a onClick={() => router.push("/")} className={styles.logo_image}>
            <Image alt="logo" src={LogoImage} />
          </a>
          <NavDropdown list={subjectRoutes} />
          <NavDropdown list={testRoutes} />
          <NavDropdown list={cityRoutes} />
          <button
            className={styles.mobile_nav_button}
            onClick={() => setNavMenuCollapsed(!navMenuCollapsed)}
          >
            <Image src={HamburgerIcon} alt="hamburger" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
