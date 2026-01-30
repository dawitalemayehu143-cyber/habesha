
export interface MotorData {
  hp: number;
  voltage: number;
  frequency: number;
  poles: number;
  slots: number;
  phases: number;
}

export interface WindingResult {
  syncSpeed: number;
  windingPitch: string;
  coilsPerGroup: number;
  totalCoils: number;
  estimatedCurrent: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
