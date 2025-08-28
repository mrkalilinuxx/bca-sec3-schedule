import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EditModal } from './EditModal';
import { useSchedule } from '@/hooks/useSchedule';
import { useToast } from '@/hooks/use-toast';
import { TIME_SLOTS, DAYS, ScheduleItem } from '@/types/schedule';
import { FiPlus, FiDownload, FiUpload, FiTrash2 } from 'react-icons/fi';

interface ScheduleGridProps {
  isEditable: boolean;
}

export const ScheduleGrid = ({ isEditable }: ScheduleGridProps) => {
  const { scheduleData, updateCell, exportSchedule, importSchedule, clearSchedule } = useSchedule();
  const { toast } = useToast();
  const [editingCell, setEditingCell] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<ScheduleItem | undefined>();
  const [cellInfo, setCellInfo] = useState<{ day: string; time: string } | undefined>();

  const getCellId = (day: string, timeSlot: string) => {
    return `${day}-${timeSlot.replace(/[: -]/g, '')}`;
  };

  const handleCellClick = (day: string, timeSlot: string) => {
    if (!isEditable) {
      toast({
        title: "Read-Only Mode",
        description: "Enter password to enable editing",
        variant: "destructive"
      });
      return;
    }

    const cellId = getCellId(day, timeSlot);
    const existingData = scheduleData[cellId];
    
    setEditingCell(cellId);
    setEditingData(existingData);
    setCellInfo({ day, time: timeSlot });
  };

  const handleSave = (item: ScheduleItem) => {
    if (editingCell) {
      updateCell(editingCell, item);
      toast({
        title: "Saved",
        description: "Subject updated successfully",
      });
    }
  };

  const handleDelete = () => {
    if (editingCell) {
      updateCell(editingCell, null);
      toast({
        title: "Deleted",
        description: "Subject removed successfully",
      });
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        try {
          await importSchedule(file);
          toast({
            title: "Import Successful",
            description: "Schedule imported successfully",
          });
        } catch (error) {
          toast({
            title: "Import Failed",
            description: error instanceof Error ? error.message : "Failed to import schedule",
            variant: "destructive"
          });
        }
      }
    };
    input.click();
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the entire schedule? This cannot be undone.')) {
      clearSchedule();
      toast({
        title: "Schedule Cleared",
        description: "All subjects have been removed",
      });
    }
  };

  const renderCell = (day: string, timeSlot: string) => {
    const cellId = getCellId(day, timeSlot);
    const cellData = scheduleData[cellId];
    
    return (
      <div
        key={cellId}
        onClick={() => handleCellClick(day, timeSlot)}
        className={`
          min-h-[70px] p-3 border border-border transition-all duration-200 cursor-pointer
          ${isEditable ? 'hover:bg-schedule-cell-hover hover:border-primary' : ''}
          ${cellData ? 'bg-schedule-cell-filled' : 'bg-schedule-cell'}
        `}
      >
        {cellData ? (
          <div className="space-y-1">
            <div className="font-medium text-card-foreground text-sm">
              {cellData.subject}
            </div>
            {cellData.details && (
              <div className="text-xs text-muted-foreground line-clamp-2">
                {cellData.details}
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-schedule-empty">
            <div className="text-center">
              <FiPlus className="w-3 h-3 mx-auto mb-1 opacity-40" />
              <span className="text-xs opacity-60">Add Subject</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      {isEditable && (
        <Card className="p-4 shadow-soft border-border">
          <div className="flex flex-wrap gap-2">
            <Button onClick={exportSchedule} variant="outline" size="sm" className="border-muted-foreground/30">
              <FiDownload className="w-4 h-4 mr-2" />
              Export JSON
            </Button>
            <Button onClick={handleImport} variant="outline" size="sm" className="border-muted-foreground/30">
              <FiUpload className="w-4 h-4 mr-2" />
              Import JSON
            </Button>
            <Button onClick={handleClear} variant="destructive" size="sm">
              <FiTrash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          </div>
        </Card>
      )}

      {/* Schedule Grid */}
      <Card className="overflow-hidden shadow-soft border-border">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header Row */}
            <div className="grid grid-cols-8 bg-schedule-header">
              <div className="p-4 text-schedule-header-foreground font-medium text-center border-r border-white/10">
                Time
              </div>
              {DAYS.map((day) => (
                <div 
                  key={day}
                  className="p-4 text-schedule-header-foreground font-medium text-center border-r border-white/10 last:border-r-0"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Time Slot Rows */}
            {TIME_SLOTS.map((slot) => (
              <div key={slot.id} className="grid grid-cols-8 border-b border-border last:border-b-0">
                {/* Time Column */}
                <div className="p-4 bg-schedule-time text-schedule-time-foreground font-medium text-center border-r border-border flex items-center justify-center">
                  <span className="text-sm text-muted-foreground">{slot.label}</span>
                </div>
                
                {/* Day Columns */}
                {DAYS.map((day) => renderCell(day, slot.time))}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Edit Modal */}
      <EditModal
        isOpen={!!editingCell}
        onClose={() => {
          setEditingCell(null);
          setEditingData(undefined);
          setCellInfo(undefined);
        }}
        onSave={handleSave}
        onDelete={handleDelete}
        initialData={editingData}
        cellInfo={cellInfo}
      />
    </div>
  );
};