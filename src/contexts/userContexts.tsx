
import { createContext, useState, useContext, type ReactNode } from 'react';
import { account } from '../lib/appwrite';
import { ID } from 'react-native-appwrite';

type User = Awaited<ReturnType<typeof account.get>>;

type UserContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  async function login(email: string, password: string) {
    try {
      await account.createEmailPasswordSession(email, password);

      const response = await account.get();
      setUser(response);
    } catch (error) {
      console.log(error instanceof Error ? error.message : String(error));
      throw error;
    }
  }

  async function register(email: string, password: string) {
    try {
      await account.create(ID.unique(), email, password);
    } catch (error) {
      console.log(error instanceof Error ? error.message : String(error));
      throw error;
    }
  }

  async function logout() {
    try {
      await account.deleteSession('current');
      setUser(null);
    } catch (error) {
      console.log(error instanceof Error ? error.message : String(error));
      throw error;
    }
  }

  return (
    <UserContext.Provider value={{ user, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser must be used inside UserProvider');
  }

  return context;
}
