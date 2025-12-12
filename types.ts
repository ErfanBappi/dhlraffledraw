export interface Employee {
  id: string; // Internal unique ID
  empNo: string;
  name: string;
  designation: string;
  attendanceStatus: string;
  isPresent: boolean;
}

export enum PrizeCategory {
  ICONIC = 'Express Iconic Collection',   // 1-20
  HOME = 'Express Home Treasure',        // 21-31
  KITCHEN = 'Kitchen Cargo',              // 32-40
}

export interface Prize {
  id: number; // 1 to 40
  name: string;
  category: PrizeCategory;
  winnerId: string | null; // Employee ID or null if not drawn
  drawnAt: number | null; // Timestamp
}

export type AppMode = 'LANDING' | 'ADMIN' | 'PARTICIPANT';