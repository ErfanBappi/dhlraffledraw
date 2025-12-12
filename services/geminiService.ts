import { GoogleGenAI, Type } from "@google/genai";
import { Employee } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// This service is mostly fallback now as user removed the generate button, 
// but we keep it type-safe.
export const generateEmployees = async (count: number): Promise<Employee[]> => {
  // Fallback
  const fallback: Employee[] = Array.from({ length: 50 }).map((_, i) => ({
    id: `fallback-${i}`,
    empNo: `${24000000 + i}`,
    name: `Employee ${i + 1}`,
    designation: 'Staff Member',
    attendanceStatus: 'Present on Venue',
    isPresent: true,
  }));
  return fallback;
};
