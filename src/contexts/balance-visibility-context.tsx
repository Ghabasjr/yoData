import { createContext, type PropsWithChildren, useContext, useState } from 'react';

type BalanceVisibilityContextValue = {
  isBalanceVisible: boolean;
  toggleBalanceVisibility: () => void;
};

const BalanceVisibilityContext = createContext<BalanceVisibilityContextValue | null>(null);

export function BalanceVisibilityProvider({ children }: PropsWithChildren) {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  const toggleBalanceVisibility = () => {
    setIsBalanceVisible((visible) => !visible);
  };

  return (
    <BalanceVisibilityContext.Provider value={{ isBalanceVisible, toggleBalanceVisibility }}>
      {children}
    </BalanceVisibilityContext.Provider>
  );
}

export function useBalanceVisibility() {
  const context = useContext(BalanceVisibilityContext);
  if (!context) {
    throw new Error('useBalanceVisibility must be used inside BalanceVisibilityProvider');
  }
  return context;
}

export function maskBalance(value: string | number, isBalanceVisible: boolean) {
  return isBalanceVisible ? String(value) : '••••••';
}
