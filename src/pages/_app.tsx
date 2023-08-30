import React, { useState } from "react";
import Head from "next/head";

import "@/assets/styles/global.scss";
import styles from "@/styles/App.module.scss";

import Footer from "../components/navigation/Footer";
import Header from "../components/navigation/Header";

function MyApp({ Component, pageProps }) {
  return (
    <>
      <div className={styles.App}>
        <Head>
          <link rel="icon" href="/favicon.png" />
          <style>
            {`
                body {
                  margin: 0px;
                }
              `}
          </style>
        </Head>
        <Header />
        <Component {...pageProps} />
        <Footer />
      </div>
    </>
  );
}

export default MyApp;
