import { createContext, ReactNode, useState, FC } from "react";

export type TutorPanelContextType = {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<any>> | null;
};

interface ITutorPanelProvider {
  children: ReactNode;
}

export const TutorPanelContext = createContext<TutorPanelContextType | null>(
  null
);

const TutorPanelProvider: FC<ITutorPanelProvider> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(true);

  return (
    <TutorPanelContext.Provider
      value={{
        sidebarCollapsed,
        setSidebarCollapsed,
      }}
    >
      {children}
    </TutorPanelContext.Provider>
  );
};

export default TutorPanelProvider;
