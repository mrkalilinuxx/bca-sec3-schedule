import { useState, useEffect } from 'react';
import { AuthSection } from '@/components/schedule/AuthSection';
import { ScheduleGrid } from '@/components/schedule/ScheduleGrid';
import { Instructions } from '@/components/schedule/Instructions';
import { useAuth } from '@/hooks/useAuth';

const Index = () => {
  const { isAuthenticated, isViewOnly } = useAuth();
  const [showSchedule, setShowSchedule] = useState(false);

  useEffect(() => {
    // Show schedule if authenticated or in view-only mode
    if (isAuthenticated || isViewOnly) {
      setShowSchedule(true);
    }
  }, [isAuthenticated, isViewOnly]);

  const handleAuthChange = (authenticated: boolean) => {
    setShowSchedule(authenticated || isViewOnly);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-primary mb-2">
            BCA Section 3 Weekly Schedule
          </h1>
          <p className="text-muted-foreground text-sm">
            Bachelor of Computer Applications - Section 3 Academic Timetable
          </p>
        </div>

        {/* Auth Section - Always show unless in view-only mode */}
        {!isViewOnly && (
          <AuthSection onAuthChange={handleAuthChange} />
        )}

        {/* Schedule Grid - Show when authenticated or in view-only mode */}
        {showSchedule && (
          <ScheduleGrid isEditable={isAuthenticated} />
        )}

        {/* Instructions */}
        {showSchedule && <Instructions />}
      </div>
    </div>
  );
};

export default Index;
