"use client";

import { hitApi } from "@/lib/helpers";
import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type UserAuthType = {
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  id: string;
};

export const UserContext = createContext<{
  user: UserAuthType | null | undefined;
  setUser: Dispatch<SetStateAction<UserAuthType | null | undefined>>;
  fetchUser: () => void;
}>({
  user: undefined,
  setUser: () => {},
  fetchUser: () => {},
});

type UserProviderProps = {
  children: ReactNode;
};

export function UserProvider({ children, ...props }: UserProviderProps) {
  const [user, setUser] = useState<UserAuthType | null | undefined>(undefined);

  const fetchUser = useCallback(() => {
    hitApi("/profile")
      .then((res) => {
        if (res.ok) {
          res.json().then((result) => {
            setUser(result.data);
          });
        } else {
          setUser(null);
        }
      })
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <UserContext.Provider {...props} value={{ user, setUser, fetchUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
