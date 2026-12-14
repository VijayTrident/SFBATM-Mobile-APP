export type OwnProfile = {
  id: string;
  memberCode: string;
  firstName: string;
  lastName: string;
  phone: string;
  countryCode: string;
  dob: string | null;
  heightKey: number | null;
  weightKey: number | null;
  complexion: string | null;
  maritalStatus: string | null;
  numberOfChildren: string | null;
  childrenLivingTogether: boolean | null;
  aboutMe: string | null;
  country: string | null;
  state: string | null;
  city: string | null;
  citizenshipStatus: string | null;
  relocation: string | null;
  completeness: number;
};

export type ProfileResponse = { profile: OwnProfile };

export type UpdateBasicDetailsRequest = {
  firstName: string;
  lastName: string;
  countryCode: string;
  phone: string;
  /** "YYYY-MM-DD". */
  dob: string;
  heightKey: number;
  weightKey: number;
  complexion: string | null;
  maritalStatus: string;
  numberOfChildren: string | null;
  childrenLivingTogether: boolean | null;
  aboutMe: string;
};

export type UpdateLocationRequest = {
  country: string;
  /** Empty for countries without a state list. */
  state: string;
  city: string;
  citizenshipStatus: string;
  relocation: string | null;
};

export type UpdateProfileResponse = { message: string; profile: OwnProfile };
