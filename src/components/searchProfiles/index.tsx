import {
  ActivityIndicator,
  Alert,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, premiumGradient } from "@/constants/theme";
import LinearGradient from "react-native-linear-gradient";
import { SlidersHorizontal } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";

import { ProfileCard } from "@/components/common/profile-card";
import { NoRecords } from "@/components/ui/no-records";
import {
  useAddToShortlistMutation,
  useRemoveFromShortlistMutation,
  useSendInterestMutation,
} from "@/services/interests-api";
import { useSearchProfilesQuery } from "@/services/profiles-api";
import type { ProfileCard as ProfileCardData } from "@/types/dashboard";
import type { SearchFilters } from "@/types/search";

import { getApiErrorMessage } from "@/utils/api-error";
import {
  countActiveFilters,
  DEFAULT_FILTER_DRAFT,
  draftToFilters,
  type FilterDraft,
  SearchFiltersForm,
  validateDraft,
} from "./search-filters";

import FormBottomSheet from "../ui/FormBottomSheet";
import PageTitle from "../ui/page-title";
import { TextField } from "../ui/text-field";

const SCREEN_PADDING = 16;
const GRID_GAP = 12;
const PAGE_SIZE = 12;
const LOAD_MORE_THRESHOLD = 400;
const SEARCH_DEBOUNCE_MS = 400;

export function SearchProfiles() {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const cardWidth = (windowWidth - SCREEN_PADDING * 2 - GRID_GAP) / 2;

  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(false);

  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const [draft, setDraft] = useState<FilterDraft>(DEFAULT_FILTER_DRAFT);
  const [appliedDraft, setAppliedDraft] =
    useState<FilterDraft>(DEFAULT_FILTER_DRAFT);
  const appliedFilters = useMemo<SearchFilters>(
    () => draftToFilters(appliedDraft),
    [appliedDraft],
  );
  const activeFilterCount = countActiveFilters(appliedDraft);
  const draftHasErrors = Object.keys(validateDraft(draft)).length > 0;

  const filters = useMemo<SearchFilters>(
    () => ({ ...appliedFilters, q: debouncedSearch }),
    [appliedFilters, debouncedSearch],
  );

  const { data, error, isLoading, isFetching, refetch } =
    useSearchProfilesQuery({ ...filters, page, pageSize: PAGE_SIZE });

  const pagination = data?.pagination;
  const hasMore = pagination ? pagination.page < pagination.totalPages : false;
  const isLoadingMore = isFetching && page > 1;
  const [refreshing, setRefreshing] = useState(false);

  // Both mutations patch the cached search results, so cards update in place.
  const [sendInterest, { isLoading: sendingInterest, originalArgs: sendingTo }] =
    useSendInterestMutation();
  const [addToShortlist] = useAddToShortlistMutation();
  const [removeFromShortlist] = useRemoveFromShortlistMutation();

  const profiles = data?.profiles ?? [];

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      if (page === 1) await refetch();
      else setPage(1);
    } finally {
      setRefreshing(false);
    }
  };

  const handleScroll = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;
    const nearEnd =
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - LOAD_MORE_THRESHOLD;
    if (nearEnd && hasMore && !isFetching && pagination) {
      setPage(pagination.page + 1);
    }
  };

  const handleToggleShortlist = async (profile: ProfileCardData) => {
    try {
      if (profile.shortlisted) await removeFromShortlist(profile.id).unwrap();
      else await addToShortlist(profile.id).unwrap();
    } catch (err) {
      Alert.alert(
        profile.shortlisted
          ? "Couldn't remove from shortlist"
          : "Couldn't add to shortlist",
        getApiErrorMessage(err as never),
      );
    }
  };

  const handleSendInterest = async (profile: ProfileCardData) => {
    try {
      await sendInterest({ userId: profile.id }).unwrap();
    } catch (err) {
      Alert.alert("Couldn't send interest", getApiErrorMessage(err as never));
    }
  };

  const handleViewProfile = (profile: ProfileCardData) => {
    console.log("view profile", profile.id);
  };

  const openFilters = () => {
    setDraft(appliedDraft);
    setVisible(true);
  };

  const closeFilters = () => {
    setVisible(false);
    setDraft(appliedDraft);
  };

  const handleClearFilters = () => {
    setDraft(DEFAULT_FILTER_DRAFT);
    setAppliedDraft(DEFAULT_FILTER_DRAFT);
    setSearch("");
    setDebouncedSearch("");
    setPage(1);
    setVisible(false);
  };

  const handleApplyFilters = () => {
    if (draftHasErrors) return;
    setAppliedDraft(draft);
    setPage(1);
    setVisible(false);
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-4 px-4 pb-8"
      contentContainerStyle={{ paddingTop: insets.top + 16 }}
      onScroll={handleScroll}
      scrollEventThrottle={200}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary.DEFAULT}
          colors={[colors.primary.DEFAULT]}
        />
      }
    >
      <PageTitle title="Search Profiles" className="pl-1" />

      <View className="w-full flex-row items-center justify-between flex-wrap gap-4">
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={
            activeFilterCount
              ? `Open filters, ${activeFilterCount} active`
              : "Open filters"
          }
          activeOpacity={0.85}
          onPress={openFilters}
          style={styles.filterShadow}
        >
          <LinearGradient
            colors={premiumGradient}
            locations={[0, 0.55, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.filter}
          >
            <SlidersHorizontal size={24} color={colors.surface} />
          </LinearGradient>
          {activeFilterCount ? (
            <View
              className="absolute -right-1.5 -top-1.5 h-5 min-w-5 items-center justify-center rounded-full border-2 border-surface bg-secondary px-1"
              pointerEvents="none"
            >
              <Text className="font-poppins-bold text-[10px] text-white">
                {activeFilterCount}
              </Text>
            </View>
          ) : null}
        </TouchableOpacity>

        <TextField
          placeholder="Search by name or keyword..."
          value={search}
          onChangeText={(value) => setSearch(value)}
          autoComplete="name"
          textContentType="name"
          containerClassName="flex-1"
        />
      </View>

      <View className="my-1 h-px bg-line" />

      {/* Results */}
      {isLoading || (isFetching && page === 1 && !refreshing) ? (
        <View className="items-center py-16">
          <ActivityIndicator size="large" color={colors.primary.DEFAULT} />
        </View>
      ) : error && !profiles.length ? (
        <NoRecords
          variant="card"
          title="Couldn't load profiles"
          description={getApiErrorMessage(error)}
          actionLabel="Try again"
          onAction={refetch}
        />
      ) : profiles.length ? (
        <>
          {pagination ? (
            <Text className="pl-1 font-poppins text-sm text-ink-muted">
              {pagination.total}{" "}
              {pagination.total === 1 ? "profile" : "profiles"} found
            </Text>
          ) : null}

          <View className="flex-row flex-wrap" style={{ gap: GRID_GAP }}>
            {profiles.map((profile) => (
              <View key={profile.id} style={{ width: cardWidth }}>
                <ProfileCard
                  compact
                  profile={profile}
                  sendingInterest={
                    sendingInterest && sendingTo?.userId === profile.id
                  }
                  onViewProfile={handleViewProfile}
                  onSendInterest={handleSendInterest}
                  onToggleShortlist={handleToggleShortlist}
                />
              </View>
            ))}
          </View>

          {isLoadingMore ? (
            <ActivityIndicator
              className="py-4"
              color={colors.primary.DEFAULT}
            />
          ) : null}
        </>
      ) : (
        <NoRecords
          variant="card"
          title="No profiles found"
          description="Try a different name, keyword or filter."
        />
      )}

      {/* Filter Form */}
      <FormBottomSheet
        visible={visible}
        title="Filters"
        description="Find your perfect match from our community"
        onClose={closeFilters}
        onSubmit={handleApplyFilters}
        submitText="Apply Filters"
        disabled={draftHasErrors}
      >
        <SearchFiltersForm
          draft={draft}
          onChange={setDraft}
          onClear={handleClearFilters}
        />
      </FormBottomSheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  filterShadow: {
    borderRadius: 14,
    boxShadow: "0 1px 16px rgba(133, 0, 31, 0.35)",
  },
  filter: {
    width: 50,
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(133, 0, 31, 0.35)",
    overflow: "hidden",
  },
});
