import React, { useState, useRef } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

import "@/assets/styles/global.scss";
import styles from "@/styles/App.module.scss";

import Footer from "../components/navigation/Footer";
import Header from "../components/navigation/Header";
import NavSidebar from "../components/navigation/NavSidebar";
import AppProvider from "@/context/AppContext";

const stripePromise = loadStripe(
  "pk_live_51NdkTpJMfpy42GmeZgC1jbXFOoJNoXpntB9q2XTfZPCJaJnpwKfmfy2asSF22NGWzkfpYjp48PjYNo2YpnMkSrpI00NQAOJQzS"
);

function MyApp({ Component, pageProps }): JSX.Element {
  const [navMenuCollapsed, setNavMenuCollapsed] = useState(true);
  const scrollableDivRef = useRef(null);
  const route = useRouter();
  const scrollToTop = () => {
    if (scrollableDivRef.current) {
      scrollableDivRef.current.scrollTop = 0;
    }
  };
  return (
    <>
      <AppProvider>
        <Elements stripe={stripePromise}>
          <div className={styles.App} ref={scrollableDivRef}>
            <Head>
              <link rel="icon" href="/favicon.png" />
              <meta
                name="viewport"
                content="width=device-width, initial-scale=1, user-scalable=no"
              />
              <script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyCy2MJZ4Lhl_JsXbg-JXlFTPyRthOZv8Fk&libraries=places"></script>
              <style>
                {`
                body {
                  margin: 0px;
                  position: fixed;
                  width: 100%;
                  top: 0;
                }
              `}
              </style>
            </Head>
            {route.pathname.includes("/tutorpanel") ||
            route.pathname.includes("/studentpanel") ||
            route.pathname.includes("/createpassword") ||
            route.pathname.includes("/login") ? (
              <Component {...pageProps} scrollToTop={scrollToTop} />
            ) : (
              <>
                <Header
                  navMenuCollapsed={navMenuCollapsed}
                  setNavMenuCollapsed={setNavMenuCollapsed}
                />
                <NavSidebar
                  navMenuCollapsed={navMenuCollapsed}
                  setNavMenuCollapsed={setNavMenuCollapsed}
                />
                <Component {...pageProps} scrollToTop={scrollToTop} />
                <Footer />
              </>
            )}
          </div>
        </Elements>
      </AppProvider>
    </>
  );
}

export default MyApp;
