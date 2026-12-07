import { Redirect } from "expo-router";

import { selectRole } from "@/store/auth-slice";
import { useAppSelector } from "@/store/hooks";

/** Sends each role to its own home screen. */
export default function Index() {
  const role = useAppSelector(selectRole);

  if (role === "SUPER_ADMIN") return <Redirect href="/users" />;
  if (role === "USER") return <Redirect href="/home" />;
  return <Redirect href="/login" />;
}
