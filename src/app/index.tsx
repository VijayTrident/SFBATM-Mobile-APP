import { Redirect } from "expo-router";

import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/auth-slice";

export default function Index() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  return <Redirect href={isAuthenticated ? "/home" : "/login"} />;
}
