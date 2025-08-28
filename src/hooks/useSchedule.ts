import { useState, useEffect, useCallback } from 'react';
import { ScheduleData, ScheduleItem } from '@/types/schedule';

const STORAGE_KEY = 'bca_sec3_schedule';

export const useSchedule = () => {
  const [scheduleData, setScheduleData] = useState<ScheduleData>({});
  const [isLoading, setIsLoading] = useState(true);

  // Load schedule from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setScheduleData(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Failed to load schedule:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save schedule to localStorage
  const saveSchedule = useCallback((data: ScheduleData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setScheduleData(data);
    } catch (error) {
      console.error('Failed to save schedule:', error);
    }
  }, []);

  // Update a single cell
  const updateCell = useCallback((cellId: string, item: ScheduleItem | null) => {
    const newData = { ...scheduleData };
    if (item) {
      newData[cellId] = item;
    } else {
      delete newData[cellId];
    }
    saveSchedule(newData);
  }, [scheduleData, saveSchedule]);

  // Export schedule as JSON
  const exportSchedule = useCallback(() => {
    const dataStr = JSON.stringify(scheduleData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `bca-sec3-schedule-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [scheduleData]);

  // Import schedule from JSON
  const importSchedule = useCallback((file: File) => {
    return new Promise<void>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          saveSchedule(data);
          resolve();
        } catch (error) {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  }, [saveSchedule]);

  // Clear all schedule data
  const clearSchedule = useCallback(() => {
    saveSchedule({});
  }, [saveSchedule]);

  return {
    scheduleData,
    isLoading,
    updateCell,
    exportSchedule,
    importSchedule,
    clearSchedule
  };
};