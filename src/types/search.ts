import type { ProfileCard } from "@/types/dashboard";

export type SearchSort =
  "relevance" | "newest" | "ageAsc" | "ageDesc" | "salaryDesc";

export type SearchFilters = {
  q?: string;
  memberCode?: string;
  ageMin?: number;
  ageMax?: number;
  heightMin?: number;
  heightMax?: number;
  city?: string;
  state?: string;
  salaryMin?: number;
  salaryMax?: number;
  citizenshipStatus?: string;
  maritalStatus?: string;
  relocation?: string;
  education?: string;
  sort?: SearchSort;
};

export type SearchProfilesParams = SearchFilters & {
  page?: number;
  pageSize?: number;
};

export type Pagination = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type SearchProfilesResponse = {
  profiles: ProfileCard[];
  pagination: Pagination;
};

export type FilterOptions = {
  cities: string[];
  states: string[];
  educations: string[];
  citizenshipStatuses: string[];
  maritalStatuses: string[];
};
