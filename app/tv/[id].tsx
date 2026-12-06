import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert, FlatList, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Shared components
import DetailsState from '@/components/DetailsState';
import CompanyList from '@/components/media/CompanyList';
import ExpandableOverview from '@/components/media/ExpandableOverview';
import GenreList from '@/components/media/GenreList';
import InfoRow from '@/components/media/InfoRow';
import MediaHero from '@/components/media/MediaHero';
import MediaStats from '@/components/media/MediaStats';
import SectionHeader from '@/components/media/SectionHeader';
import WebsiteButton from '@/components/media/WebsiteButton';

// TV components
import EpisodeCard from '@/components/tv/EpisodeCard';
import NetworkList from '@/components/tv/NetworkList';
import SeasonCard from '@/components/tv/SeasonCard';

// Hooks
import useBookmark from '@/hooks/useBookmark';
import useFetch from '@/hooks/useFetch';

// Services
import { fetchTvShowDetails } from '@/services/api';
import {
  isMediaSaved as isTvShowSaved,
  saveMedia as saveTvShow,
} from '@/services/appwrite';

// Utilities
import {
  formatCountry,
  formatDate,
  formatLanguage,
  formatRating,
  formatRuntime,
  formatYear,
} from '@/utils/formatters';

const TVDetailsScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { id } = useLocalSearchParams<{ id: string }>();

  const loadTvShow = useCallback(() => fetchTvShowDetails(id), [id]);

  const { data: tvShow, loading, error, refetch } = useFetch(loadTvShow);

  const tvToSaveable = (show: TvShowDetails): SaveableMedia => ({
    id: show.id,
    title: show.name,
    poster_path: show.poster_path,
    vote_average: show.vote_average,
    release_date: show.first_air_date,
    media_type: show.media_type,
  });

  const { isSaved, isSaving, isChecking, handleSave } =
    useBookmark<TvShowDetails>({
      item: tvShow,
      checkSaved: isTvShowSaved,
      saveItem: (show) => saveTvShow(tvToSaveable(show)),
    });

  const onSave = async () => {
    try {
      await handleSave();
    } catch {
      Alert.alert('Could not save TV show', 'Please try again.');
    }
  };

  if (loading || error || !tvShow) {
    return (
      <DetailsState
        loading={loading}
        error={error}
        onRetry={() => refetch()}
        onBack={() => router.back()}
      />
    );
  }

  const firstYear = formatYear(tvShow.first_air_date);
  const lastYear = formatYear(tvShow.last_air_date);

  const releasePeriod = tvShow.in_production
    ? `${firstYear} – Present`
    : firstYear !== lastYear && lastYear !== 'TBA'
      ? `${firstYear} – ${lastYear}`
      : firstYear;

  return (
    <View className="flex-1 bg-primary">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 40,
        }}
      >
        {/* HERO */}

        <MediaHero
          title={tvShow.name}
          subtitle={`${releasePeriod} • ${tvShow.type || 'TV Series'}`}
          tagline={tvShow.tagline}
          posterPath={tvShow.poster_path}
          backdropPath={tvShow.backdrop_path}
          status={tvShow.status}
          isActive={tvShow.in_production}
          isSaved={isSaved}
          isSaving={isSaving}
          isChecking={isChecking}
          onSave={onSave}
          onBack={() => router.back()}
        />

        <View className="px-5">
          {/* STATISTICS */}

          <MediaStats
            voteCount={tvShow.vote_count}
            stats={[
              {
                icon: 'star',
                value: formatRating(tvShow.vote_average, tvShow.vote_count),
                label: 'Rating',
                color: '#FACC15',
              },
              {
                icon: 'layers-outline',
                value: tvShow.number_of_seasons,
                label: 'Seasons',
              },
              {
                icon: 'tv-outline',
                value: tvShow.number_of_episodes,
                label: 'Episodes',
              },
              {
                icon: 'time-outline',
                value: formatRuntime(tvShow.episode_run_time?.[0]),
                label: 'Runtime',
              },
            ]}
          />

          {/* GENRES */}

          <GenreList genres={tvShow.genres ?? []} />

          {/* OVERVIEW */}

          <ExpandableOverview key={tvShow.id} overview={tvShow.overview} />
        </View>

        {/* SEASONS */}

        {!!tvShow.seasons?.length && (
          <View className="mt-8">
            <View className="px-5">
              <SectionHeader
                title="Seasons"
                subtitle={`${tvShow.number_of_seasons} seasons`}
              />
            </View>

            <FlatList
              data={tvShow.seasons}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <SeasonCard {...item} />}
              contentContainerStyle={{
                paddingHorizontal: 20,
              }}
            />
          </View>
        )}

        <View className="px-5">
          {/* UPCOMING EPISODE */}

          {!!tvShow.next_episode_to_air && (
            <View className="mt-8">
              <SectionHeader title="Upcoming Episode" />

              <EpisodeCard episode={tvShow.next_episode_to_air} upcoming />
            </View>
          )}

          {/* LATEST EPISODE */}

          {!!tvShow.last_episode_to_air && (
            <View className="mt-8">
              <SectionHeader title="Latest Episode" />

              <EpisodeCard episode={tvShow.last_episode_to_air} />
            </View>
          )}

          {/* NETWORKS */}

          <NetworkList networks={tvShow.networks ?? []} />

          {/* SHOW INFORMATION */}

          <View className="mt-8">
            <SectionHeader title="Show Information" />

            <View className="bg-dark-100 rounded-2xl px-4">
              <InfoRow label="Original Title" value={tvShow.original_name} />

              <InfoRow label="Status" value={tvShow.status} />

              <InfoRow
                label="First Aired"
                value={formatDate(tvShow.first_air_date)}
              />

              <InfoRow
                label="Last Aired"
                value={formatDate(tvShow.last_air_date)}
              />

              <InfoRow
                label="Original Language"
                value={formatLanguage(tvShow.original_language)}
              />

              <InfoRow
                label="Languages"
                value={tvShow.languages?.map(formatLanguage).join(', ')}
              />

              <InfoRow
                label="Countries"
                value={tvShow.origin_country?.map(formatCountry).join(', ')}
              />

              <InfoRow label="Show Type" value={tvShow.type} />

              <InfoRow
                label="In Production"
                value={tvShow.in_production ? 'Yes' : 'No'}
                last
              />
            </View>
          </View>

          {/* PRODUCTION COMPANIES */}

          <CompanyList companies={tvShow.production_companies ?? []} />

          {/* OFFICIAL WEBSITE */}

          <WebsiteButton url={tvShow.homepage} />
        </View>
      </ScrollView>
    </View>
  );
};

export default TVDetailsScreen;
