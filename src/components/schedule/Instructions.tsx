import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FiInfo, FiLock, FiEdit3, FiDownload, FiShare2, FiEye } from 'react-icons/fi';

export const Instructions = () => {
  return (
    <Card className="mt-8 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <FiInfo className="w-5 h-5" />
          How to Use the Schedule
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <FiEye className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm">View Mode (Default)</h4>
                <p className="text-sm text-muted-foreground">
                  Schedule is visible to everyone but cannot be edited without password.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiLock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm">Enable Editing</h4>
                <p className="text-sm text-muted-foreground">
                  Enter the password to unlock editing capabilities.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiEdit3 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm">Add/Edit Subjects</h4>
                <p className="text-sm text-muted-foreground">
                  Click any cell to add or modify subject details.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <FiDownload className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm">Export/Import</h4>
                <p className="text-sm text-muted-foreground">
                  Save your schedule as JSON and share with other users.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiShare2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm">Share Schedule</h4>
                <p className="text-sm text-muted-foreground">
                  Use the view-only link to share with students and faculty.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                ⌨
              </div>
              <div>
                <h4 className="font-semibold text-sm">Keyboard Shortcuts</h4>
                <p className="text-sm text-muted-foreground">
                  Ctrl+Enter to save, Escape to cancel editing.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <div className="bg-secondary/50 p-3 rounded-lg">
            <h4 className="font-semibold text-sm mb-1 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Features
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Fully responsive design that works on all devices</li>
              <li>• Automatic saving to browser storage</li>
              <li>• Password-protected editing with persistent sessions</li>
              <li>• Export/import functionality for data portability</li>
              <li>• Shareable view-only links for easy distribution</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};