import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { FiLock, FiCopy, FiLogOut } from 'react-icons/fi';

interface AuthSectionProps {
  onAuthChange: (authenticated: boolean) => void;
}

export const AuthSection = ({ onAuthChange }: AuthSectionProps) => {
  const [password, setPassword] = useState('');
  const { isAuthenticated, authenticate, logout, getViewOnlyLink } = useAuth();
  const { toast } = useToast();

  const handleAuth = () => {
    if (authenticate(password)) {
      onAuthChange(true);
      setPassword('');
      toast({
        title: "Access Granted",
        description: "You can now edit the schedule",
      });
    } else {
      toast({
        title: "Access Denied", 
        description: "Incorrect password",
        variant: "destructive"
      });
    }
  };

  const handleLogout = () => {
    logout();
    onAuthChange(false);
    toast({
      title: "Logged Out",
      description: "Editing access removed",
    });
  };

  const copyViewLink = async () => {
    try {
      await navigator.clipboard.writeText(getViewOnlyLink());
      toast({
        title: "Link Copied",
        description: "View-only link copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Please copy the link manually",
        variant: "destructive"
      });
    }
  };

  if (isAuthenticated) {
    return (
      <Card className="mb-6 border-border shadow-soft">
        <CardHeader className="pb-3 border-b bg-muted/30">
          <CardTitle className="text-lg text-primary flex items-center gap-2">
            <FiLock className="w-5 h-5" />
            Editing Access Granted
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleLogout} variant="outline" className="flex-1 border-muted-foreground/30">
              <FiLogOut className="w-4 h-4 mr-2" />
              Lock Schedule
            </Button>
            <Button onClick={copyViewLink} variant="outline" className="flex-1 border-muted-foreground/30">
              <FiCopy className="w-4 h-4 mr-2" />
              Copy Share Link
            </Button>
          </div>
          <div className="p-3 bg-muted/50 rounded border">
            <p className="text-sm text-muted-foreground mb-2">
              Share this view-only link:
            </p>
            <div className="bg-card p-2 rounded border text-xs font-mono text-muted-foreground break-all">
              {getViewOnlyLink()}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mb-6 border-border shadow-soft">
      <CardHeader className="text-center border-b bg-muted/30">
        <CardTitle className="text-xl text-primary">
          BCA Section 3 Weekly Schedule
        </CardTitle>
        <p className="text-muted-foreground text-sm">
          Enter password to enable editing or view the read-only schedule
        </p>
      </CardHeader>
      <CardContent className="max-w-md mx-auto space-y-4 pt-6">
        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium">Editing Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
            placeholder="Enter password to enable editing"
            className="focus:ring-primary border-muted-foreground/30"
          />
        </div>
        <Button 
          onClick={handleAuth} 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <FiLock className="w-4 h-4 mr-2" />
          Enable Editing
        </Button>
        
        <div className="pt-4 border-t">
          <div className="p-3 bg-muted/50 rounded border">
            <p className="text-sm text-muted-foreground mb-2">
              View-only link (no password required):
            </p>
            <div className="bg-card p-2 rounded border text-xs font-mono text-muted-foreground break-all mb-2">
              {getViewOnlyLink()}
            </div>
            <Button 
              onClick={copyViewLink} 
              variant="outline" 
              size="sm"
              className="w-full border-muted-foreground/30"
            >
              <FiCopy className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};