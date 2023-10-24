import { createContext, ReactNode, useState, FC, useEffect } from "react";
import jwt_decode from "jwt-decode";

interface ITutorInfo {
  id: string;
  addres: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  image: string;
}

interface IStudentInfo {
  id: string;
  addres: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
}

export type TutorPanelContextType = {
  sidebarCollapsed: boolean;
  searchValue: string;
  tutorBasicInfo: ITutorInfo;
  studentBasicInfo: IStudentInfo;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<any>> | null;
  setSearchValue: React.Dispatch<React.SetStateAction<any>> | null;
};

interface ITutorPanelProvider {
  children: ReactNode;
}

export const TutorPanelContext = createContext<TutorPanelContextType | null>(
  null
);

const TutorPanelProvider: FC<ITutorPanelProvider> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(true);
  const [searchValue, setSearchValue] = useState<string>("");
  const [tutorBasicInfo, setTutorBasicInfo] = useState<any>();
  const [studentBasicInfo, setStudentBasicInfo] = useState<any>();
  useEffect(() => {
    if (typeof window !== "undefined") {
      const registerTutorToken = sessionStorage.getItem("toptier-tutor-token");
      const tutorToken = localStorage.getItem("toptier-tutor-token");
      const registerStudentToken = sessionStorage.getItem(
        "toptier-student-token"
      );
      const studentToken = localStorage.getItem("toptier-student-token");
      if (registerTutorToken) setTutorBasicInfo(jwt_decode(registerTutorToken));
      if (tutorToken) setTutorBasicInfo(jwt_decode(tutorToken));
      if (registerStudentToken)
        setStudentBasicInfo(jwt_decode(registerStudentToken));
      if (studentToken) setStudentBasicInfo(jwt_decode(studentToken));
    }
  }, []);

  return (
    <TutorPanelContext.Provider
      value={{
        sidebarCollapsed,
        searchValue,
        tutorBasicInfo,
        studentBasicInfo,
        setSidebarCollapsed,
        setSearchValue,
      }}
    >
      {children}
    </TutorPanelContext.Provider>
  );
};

export default TutorPanelProvider;
