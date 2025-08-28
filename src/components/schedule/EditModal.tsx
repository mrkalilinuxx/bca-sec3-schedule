import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScheduleItem } from '@/types/schedule';
import { FiSave, FiTrash2, FiX } from 'react-icons/fi';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: ScheduleItem) => void;
  onDelete: () => void;
  initialData?: ScheduleItem;
  cellInfo?: {
    day: string;
    time: string;
  };
}

export const EditModal = ({ 
  isOpen, 
  onClose, 
  onSave, 
  onDelete, 
  initialData,
  cellInfo 
}: EditModalProps) => {
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');

  useEffect(() => {
    if (initialData) {
      setSubject(initialData.subject);
      setDetails(initialData.details);
    } else {
      setSubject('');
      setDetails('');
    }
  }, [initialData, isOpen]);

  const handleSave = () => {
    if (subject.trim()) {
      const item: ScheduleItem = {
        subject: subject.trim(),
        details: details.trim(),
        timestamp: new Date().toISOString()
      };
      onSave(item);
      onClose();
    }
  };

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSave();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" onKeyDown={handleKeyPress}>
        <DialogHeader>
          <DialogTitle className="text-primary">
            {initialData ? 'Edit Subject' : 'Add Subject'}
          </DialogTitle>
          {cellInfo && (
            <p className="text-sm text-muted-foreground">
              {cellInfo.day} • {cellInfo.time}
            </p>
          )}
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="subject">Subject Name *</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Mathematics, Computer Science"
            className="focus:ring-primary border-muted-foreground/30"
              autoFocus
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="details">Details (Optional)</Label>
            <Textarea
              id="details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="e.g., Room 101, Dr. Smith, Chapter 5"
              className="focus:ring-primary border-muted-foreground/30"
              rows={3}
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          {initialData && (
            <Button 
              onClick={handleDelete} 
              variant="destructive"
              size="sm"
            >
              <FiTrash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          )}
          <Button onClick={onClose} variant="outline" size="sm">
            <FiX className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button 
            onClick={handleSave} 
            disabled={!subject.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            size="sm"
          >
            <FiSave className="w-4 h-4 mr-2" />
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};