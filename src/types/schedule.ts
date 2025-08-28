export interface ScheduleItem {
  subject: string;
  details: string;
  timestamp: string;
}

export interface ScheduleData {
  [key: string]: ScheduleItem;
}

export interface TimeSlot {
  id: string;
  label: string;
  time: string;
}

export const TIME_SLOTS: TimeSlot[] = [
  { id: 'slot1', label: '9:00 - 10:00', time: '9:00 - 10:00' },
  { id: 'slot2', label: '10:00 - 11:00', time: '10:00 - 11:00' },
  { id: 'slot3', label: '11:00 - 12:00', time: '11:00 - 12:00' },
  { id: 'slot4', label: '12:00 - 1:00', time: '12:00 - 1:00' },
  { id: 'slot5', label: '1:00 - 2:00', time: '1:00 - 2:00' },
  { id: 'slot6', label: '2:00 - 3:00', time: '2:00 - 3:00' },
  { id: 'slot7', label: '3:00 - 4:00', time: '3:00 - 4:00' },
  { id: 'slot8', label: '4:00 - 5:00', time: '4:00 - 5:00' }
];

export const DAYS = [
  'Monday',
  'Tuesday', 
  'Wednesday',
  'Thursday',
  'Friday',
  'Time',
  'Notice'
];

export const SCHEDULE_PASSWORD = 'sec3admin';