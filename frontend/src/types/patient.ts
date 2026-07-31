export interface Patient {
    id: string;
    name: string;
    age: number;
    gender: "Male" | "Female" | "Other";
  
    diagnosis: string;
  
    progress: number;
  
    lastSession: string;
  
    therapyGoals: string[];
  
    medications: string[];
  
    precautions: string[];
  
    therapistNotes: string;
  }