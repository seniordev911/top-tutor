import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export function useCookies(name: string, value: any) {
  const [cookies, setCookies] = useState<any>();

  useEffect(() => {
    const values = Cookies.get(name);
    if (!values) {
      Cookies.set(name, JSON.stringify(value));
      setCookies(value);
    } else {
      //   setCookies(JSON.parse(values));
    }
  }, [name, value]);

  const setCookie = (
    name: string,
    value: any,
    options?: Cookies.CookieAttributes
  ) => {
    Cookies.set(name, JSON.stringify(value), options);
    setCookies(value);
  };

  const removeCookie = (name: string, options?: Cookies.CookieAttributes) => {
    Cookies.remove(name, options);
    setCookies(null);
  };

  return {
    cookies,
    setCookie,
    removeCookie,
  };
}
