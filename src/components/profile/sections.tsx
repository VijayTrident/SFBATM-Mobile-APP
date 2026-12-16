import { type LucideIcon } from "lucide-react-native";
import Briefcase from "lucide-react-native/icons/briefcase";
import ImageIcon from "lucide-react-native/icons/image";
import MapPin from "lucide-react-native/icons/map-pin";
import Search from "lucide-react-native/icons/search";
import SlidersHorizontal from "lucide-react-native/icons/sliders-horizontal";
import User from "lucide-react-native/icons/user";
import Users from "lucide-react-native/icons/users";
import type { ReactNode } from "react";

import { Matches } from "@/components/interests/matches";
import { ReceivedInterests } from "@/components/interests/received-interests";
import { SentInterests } from "@/components/interests/sent-interests";
import { BasicDetailsForm } from "@/components/profile/basic-details-form";
import { FamilyForm } from "@/components/profile/family-form";
import { LocationForm } from "@/components/profile/location-form";
import { LookingForForm } from "@/components/profile/looking-for-form";
import { PhotosPanel } from "@/components/profile/photos-panel";
import { PreferencesForm } from "@/components/profile/preferences-form";
import { Professional } from "@/components/profile/professional";
import type { MyContact } from "@/types/auth";
import type { OwnProfile } from "@/types/profile";

type SectionData = { profile: OwnProfile; contact?: MyContact };

export type ProfileSection = {
  key: string;
  label: string;
  icon: LucideIcon;
  render: (data: SectionData) => ReactNode;
};

export const PROFILE_SECTIONS: ProfileSection[] = [
  {
    key: "basic",
    label: "Basic Details",
    icon: User,
    render: ({ profile, contact }) => (
      <BasicDetailsForm profile={profile} phone={contact?.phone ?? ""} />
    ),
  },
  {
    key: "location",
    label: "Location",
    icon: MapPin,
    render: ({ profile }) => <LocationForm profile={profile} />,
  },
  {
    key: "family",
    label: "Family",
    icon: Users,
    render: ({ profile, contact }) => (
      <FamilyForm profile={profile} contact={contact?.family} />
    ),
  },
  {
    key: "professional",
    label: "Professional",
    icon: Briefcase,
    render: ({ profile }) => <Professional profile={profile} />,
  },
  {
    key: "preferences",
    label: "Preferences",
    icon: SlidersHorizontal,
    render: ({ profile }) => <PreferencesForm profile={profile} />,
  },
  {
    key: "looking-for",
    label: "Looking For",
    icon: Search,
    render: ({ profile }) => <LookingForForm profile={profile} />,
  },
  {
    key: "photos",
    label: "Photos",
    icon: ImageIcon,
    render: ({ profile }) => <PhotosPanel profile={profile} />,
  },
];

export type InterestSection = {
  key: string;
  title: string;
  component: ReactNode;
};

export const INTERESTS_SECTIONS: InterestSection[] = [
  { key: "received", title: "Received", component: <ReceivedInterests /> },
  { key: "sent", title: "Sent", component: <SentInterests /> },
  { key: "matches", title: "Matches", component: <Matches /> },
  // { key: "shortlist", title: "Shortlist", component: <Shortlist /> },
];
