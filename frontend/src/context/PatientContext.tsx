import {
    createContext,
    useContext,
    useState,
    type ReactNode,
  } from "react";
  
  import type { Patient } from "@/types/patient";
  
  interface PatientContextType {
    selectedPatient: Patient | null;
    setSelectedPatient: (patient: Patient | null) => void;
  }
  
  const PatientContext = createContext<PatientContextType | undefined>(undefined);
  
  interface PatientProviderProps {
    children: ReactNode;
  }
  
  export function PatientProvider({ children }: PatientProviderProps) {
    const [selectedPatient, setSelectedPatient] =
      useState<Patient | null>(null);
  
    return (
      <PatientContext.Provider
        value={{
          selectedPatient,
          setSelectedPatient,
        }}
      >
        {children}
      </PatientContext.Provider>
    );
  }
  
  export function usePatient() {
    const context = useContext(PatientContext);
  
    if (!context) {
      throw new Error("usePatient must be used inside PatientProvider");
    }
  
    return context;
  }