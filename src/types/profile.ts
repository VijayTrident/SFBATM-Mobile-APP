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
  /** Contact fields here are masked; the real ones come from GET /profile/me/contact. */
  family: {
    fatherName: string | null;
    fatherOccupation: string | null;
    motherName: string | null;
    motherOccupation: string | null;
    siblings: number | null;
    familyType: string | null;
  } | null;
  completeness: number;
  education: string | null;
  occupation: string | null;
  company: string | null;
  salaryUsd: number | null;
  age: number | null;
  lookingFor: string | null;
  photos: ProfilePhoto[];
  photosHidden: boolean;
  preference: {
    ageMin: number | null;
    ageMax: number | null;
    heightMinCm: number | null;
    heightMaxCm: number | null;
    salaryMin: number | null;
    locations: string[];
    relocationOk: boolean | null;
  } | null;
};

export type ProfilePhoto = {
  id: string;
  url: string;
  isPrimary: boolean;
  isHidden: boolean;
  order: number;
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

export type UpdateFamilyRequest = {
  fatherName: string;
  fatherOccupation: string;
  fatherPhone: string;
  fatherEmail: string;
  motherName: string;
  motherOccupation: string;
  motherPhone: string;
  motherEmail: string;
  siblings: number | null;
  familyType: string | null;
};

export type UpdateProfessionalRequest = {
  education: string;
  occupation: string;
  company: string;
  salaryUsd: number | null;
};

export type UpdatePreferencesRequest = {
  ageMin: number | null;
  ageMax: number | null;
  heightMinCm: number | null;
  heightMaxCm: number | null;
  salaryMin: number | null;
  locations: string[];
  relocationOk: boolean;
};

export type UpdateLookingForRequest = { lookingFor: string };

export type UpdateProfileResponse = { message: string; profile: OwnProfile };
