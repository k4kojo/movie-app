import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert, ScrollView, View } from 'react-native';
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

// Movie components
import CollectionCard from '@/components/movies/CollectionCard';
import MovieFinancials from '@/components/movies/MovieFinancials';

// Hooks
import useBookmark from '@/hooks/useBookmark';
import useFetch from '@/hooks/useFetch';

// Services
import { fetchMovieDetails } from '@/services/api';
import {
  isMediaSaved as isMovieSaved,
  saveMedia as saveMovie,
} from '@/services/appwrite';

// Utilities
import {
  formatDate,
  formatLanguage,
  formatRating,
  formatRuntime,
  formatYear,
} from '@/utils/formatters';

const MovieDetailsScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { id } = useLocalSearchParams<{ id: string }>();

  const loadMovie = useCallback(() => fetchMovieDetails(id), [id]);

  const { data: movie, loading, error, refetch } = useFetch(loadMovie);

  const { isSaved, isSaving, isChecking, handleSave } = useBookmark({
    item: movie,
    checkSaved: isMovieSaved,
    saveItem: saveMovie,
  });

  const onSave = async () => {
    try {
      await handleSave();
    } catch {
      Alert.alert('Could not save movie', 'Please try again.');
    }
  };

  if (loading || error || !movie) {
    return (
      <DetailsState
        loading={loading}
        error={error}
        onRetry={() => refetch()}
        onBack={() => router.back()}
      />
    );
  }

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
          title={movie.title}
          subtitle={`${formatYear(movie.release_date)} • ${formatRuntime(movie.runtime)}`}
          tagline={movie.tagline}
          posterPath={movie.poster_path}
          backdropPath={movie.backdrop_path}
          status={movie.status}
          isActive={movie.status === 'Released'}
          isSaved={isSaved}
          isSaving={isSaving}
          isChecking={isChecking}
          onSave={onSave}
          onBack={() => router.back()}
        />

        <View className="px-5">
          {/* STATISTICS */}

          <MediaStats
            voteCount={movie.vote_count}
            stats={[
              {
                icon: 'star',
                value: formatRating(movie.vote_average, movie.vote_count),
                label: 'Rating',
                color: '#FACC15',
              },
              {
                icon: 'time-outline',
                value: formatRuntime(movie.runtime),
                label: 'Runtime',
              },
              {
                icon: 'calendar-outline',
                value: formatYear(movie.release_date),
                label: 'Year',
              },
              {
                icon: 'trending-up-outline',
                value: movie.popularity.toFixed(1),
                label: 'Popularity',
              },
            ]}
          />

          {/* GENRES */}

          <GenreList genres={movie.genres ?? []} />

          {/* OVERVIEW */}

          <ExpandableOverview key={movie.id} overview={movie.overview} />

          {/* BOX OFFICE */}

          <MovieFinancials budget={movie.budget} revenue={movie.revenue} />

          {/* COLLECTION */}

          <CollectionCard collection={movie.belongs_to_collection} />

          {/* MOVIE INFORMATION */}

          <View className="mt-8">
            <SectionHeader title="Movie Information" />

            <View className="bg-dark-100 rounded-2xl px-4">
              <InfoRow label="Original Title" value={movie.original_title} />

              <InfoRow
                label="Release Date"
                value={formatDate(movie.release_date)}
              />

              <InfoRow label="Status" value={movie.status} />

              <InfoRow label="Runtime" value={formatRuntime(movie.runtime)} />

              <InfoRow
                label="Original Language"
                value={formatLanguage(movie.original_language)}
              />

              <InfoRow
                label="Spoken Languages"
                value={movie.spoken_languages
                  ?.map((language) => language.english_name)
                  .join(', ')}
              />

              <InfoRow
                label="Countries"
                value={movie.production_countries
                  ?.map((country) => country.name)
                  .join(', ')}
              />

              <InfoRow label="IMDb ID" value={movie.imdb_id} last />
            </View>
          </View>

          {/* PRODUCTION COMPANIES */}

          <CompanyList companies={movie.production_companies ?? []} />

          {/* OFFICIAL WEBSITE */}

          <WebsiteButton url={movie.homepage} />
        </View>
      </ScrollView>
    </View>
  );
};

export default MovieDetailsScreen;
