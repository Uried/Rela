import { useSyncExternalStore } from "react";
import { loadProfileData, subscribeProfile, profileSnapshot } from "../utils/profileStore";

export default function useProfileData() {
  useSyncExternalStore(subscribeProfile, profileSnapshot, profileSnapshot);
  return loadProfileData();
}
