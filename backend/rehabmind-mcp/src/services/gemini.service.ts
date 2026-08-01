import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateTherapyPlan(patient: any) {
  const prompt = `
You are an expert rehabilitation therapist.

Generate a rehabilitation plan for this patient.

Patient:
Name: ${patient.name}
Age: ${patient.age}
Diagnosis: ${patient.diagnosis}

Therapy Goals:
${patient.therapyGoals.join(", ")}

Medications:
${patient.medications.join(", ") || "None"}

Precautions:
${patient.precautions.join(", ") || "None"}

Therapist Notes:
${patient.therapistNotes}

Return your response in markdown with these sections:

# Session Objectives
# Recommended Exercises
# Safety Notes
# Session Duration
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}