import { createContext, ReactNode, useState, FC } from "react";

export type AppContextType = {
  findTutorModalOpened: boolean;
  contactTutorModalOpened: boolean;
  successModalOpened: boolean;
  city: string;
  state: string;
  zipcode: string;
  subject: string;
  test: string;
  fixedPostion: boolean;
  setFindTutorModalOpened: React.Dispatch<React.SetStateAction<any>> | null;
  setContactTutorModalOpened: React.Dispatch<React.SetStateAction<any>> | null;
  setCity: React.Dispatch<React.SetStateAction<any>> | null;
  setState: React.Dispatch<React.SetStateAction<any>> | null;
  setZipcode: React.Dispatch<React.SetStateAction<any>> | null;
  setSubject: React.Dispatch<React.SetStateAction<any>> | null;
  setTest: React.Dispatch<React.SetStateAction<any>> | null;
  setSuccessModalOpened: React.Dispatch<React.SetStateAction<any>> | null;
  setFixedPosition: React.Dispatch<React.SetStateAction<any>> | null;
};

interface IAppProvider {
  children: ReactNode;
}

export const AppContext = createContext<AppContextType | null>(null);

const AppProvider: FC<IAppProvider> = ({ children }) => {
  const [findTutorModalOpened, setFindTutorModalOpened] =
    useState<boolean>(false);
  const [contactTutorModalOpened, setContactTutorModalOpened] =
    useState<boolean>(false);
  const [successModalOpened, setSuccessModalOpened] = useState<boolean>(false);
  const [fixedPostion, setFixedPosition] = useState<boolean>(false);
  const [city, setCity] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [zipcode, setZipcode] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [test, setTest] = useState<string>("");

  return (
    <AppContext.Provider
      value={{
        findTutorModalOpened,
        contactTutorModalOpened,
        city,
        state,
        zipcode,
        subject,
        test,
        successModalOpened,
        fixedPostion,
        setFindTutorModalOpened,
        setContactTutorModalOpened,
        setCity,
        setState,
        setZipcode,
        setSubject,
        setTest,
        setSuccessModalOpened,
        setFixedPosition,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
