import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock, KeyRound } from 'lucide-react';

const Auth = () => {
  const [keyword, setKeyword] = useState('');
  const [error, setError] = useState('');
  const { isAuthenticated, login } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(keyword);
    if (!success) {
      setError('Invalid access keyword. Please try again.');
      setKeyword('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/50">
      <div className="w-full max-w-md space-y-8 p-6">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">FinOps Console</h1>
          <p className="mt-2 text-muted-foreground">AI-Native Cost Optimization Platform</p>
        </div>

        <Card className="finops-card">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <KeyRound className="w-5 h-5 text-primary" />
              Access Required
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="password"
                  placeholder="Enter access keyword"
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value);
                    setError('');
                  }}
                  className="text-center"
                  autoFocus
                />
              </div>
              
              {error && (
                <Alert className="border-destructive/50 bg-destructive/10">
                  <AlertDescription className="text-destructive">
                    {error}
                  </AlertDescription>
                </Alert>
              )}
              
              <Button 
                type="submit" 
                className="w-full hero-gradient text-white font-medium"
                disabled={!keyword.trim()}
              >
                Access Platform
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          Secure access to financial operations dashboard
        </p>
      </div>
    </div>
  );
};

export default Auth;