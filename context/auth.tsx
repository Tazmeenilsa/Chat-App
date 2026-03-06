import { useContext, createContext, type PropsWithChildren, useState, useEffect } from 'react';

interface AuthContextType {
  signIn: (token: string) => void;
  signOut: () => void;
  userToken: string | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  signIn: () => null,
  signOut: () => null,
  userToken: null,
  isLoading: true,
});

export function useAuth() {
  const value = useContext(AuthContext);
  if (process.env.NODE_ENV !== 'production') {
    if (!value) {
      throw new Error('useAuth must be wrapped in a <AuthProvider />');
    }
  }
  return value;
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would check secure storage for a token here.
    // setTimeout simulates a loading state.
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  const signIn = (token: string) => {
    setUserToken(token);
  };

  const signOut = () => {
    setUserToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        signIn,
        signOut,
        userToken,
        isLoading,
      }}>
      {children}
    </AuthContext.Provider>
  );
}
