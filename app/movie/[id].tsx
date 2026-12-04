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
import { isMovieSaved, saveMovie } from '@/services/appwrite';

// Utilities
import {
  formatDate,
  formatLanguage,
  formatRating,
  formatRuntime,
  formatYear,
} from '@/utils/formatters';

const MovieDetails = () => {
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const { id } = useLocalSearchParams();

  const loadMovie: () => ReturnType<typeof fetchMovieDetails> = useCallback(
    () => fetchMovieDetails(id as string),
    [id],
  );

  const { data: movie, loading } = useFetch(loadMovie);

  const movieId: number | undefined = movie?.id;

  useEffect(() => {
    if (movieId === undefined) return;

    let ignore: boolean = false;

    const checkSavedStatus = async (id: number): Promise<void> => {
      try {
        const saved: boolean = await isMovieSaved(id);
        if (!ignore) setIsSaved(saved);
      } catch (error: unknown) {
        if (!ignore) console.error('Could not check bookmark:', error);
      }
    };

    void checkSavedStatus(movieId);

    return () => {
      ignore = true;
    };
  }, [movieId]);

  const handleSave = async (): Promise<void> => {
    if (!movie || isSaved || isSaving) return;

    setIsSaving(true);
    try {
      await saveMovie(movie);
      setIsSaved(true);
    } catch (error: unknown) {
      console.error('Could not save movie:', error);
      Alert.alert('Could not save movie', 'Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View className="bg-primary flex-1">
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#ffffff" />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <View>
            <Image
              source={{
                uri: `${TMDB_CONFIG.IMAGE_BASE_URL}${movie?.poster_path}`,
              }}
              className="w-full h-[550px]"
              resizeMode="stretch"
            />
            <LinearGradient
              pointerEvents="none"
              colors={['#03001400', '#030014']}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 120,
              }}
            />
          </View>

          <View className="flex-col items-start justify-center mt-5 px-5">
            <Text className="text-white font-bold text-xl">{movie?.title}</Text>
            <View className="flex-row items-center gap-x-1 mt-2 w-full">
              <Text className="text-light-200 text-sm">
                {movie?.release_date?.split('-')[0]} •
              </Text>
              <Text className="text-light-200 text-sm">
                {movie?.runtime} mins
              </Text>
              <Pressable
                className="ml-auto"
                onPress={handleSave}
                disabled={!movie || isSaving || isSaved}
              >
                <Ionicons
                  name={isSaved ? 'bookmark' : 'bookmark-outline'}
                  size={22}
                  color={isSaved ? '#AB8BFF' : '#A8B5DB'}
                />
              </Pressable>
            </View>
            <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-2 mt-2">
              <Image source={icons.star} className="size-4" />
              <Text className="text-white font-bold text-sm">
                {Math.round(movie?.vote_average ?? 0)}/10
              </Text>
              <Text className="text-light-200 text-sm">
                ({movie?.vote_count} votes)
              </Text>
            </View>

            <MovieInfo label="Overview" value={movie?.overview || 'N/A'} />

            <View className="fle flex-row justify-between w-1/2">
              <MovieInfo
                label="Genres"
                value={
                  movie?.genres?.map((genre) => genre.name).join(', ') || 'N/A'
                }
              />
              <MovieInfo
                label="Rating"
                value={movie?.adult ? '18+' : 'All Ages'}
              />
            </View>

            <View className="flex flex-row justify-between w-1/2">
              <MovieInfo
                label="Budget"
                value={`$${Math.round(movie?.budget ?? 0) / 1_000_000}M`}
              />
              <MovieInfo
                label="Revenue"
                value={`$${Math.round(movie?.revenue ?? 0) / 1_000_000}M`}
              />
            </View>

            <MovieInfo
              label="Production Companies"
              value={
                movie?.production_companies.map((pc) => pc.name).join(' - ') ||
                'N/A'
              }
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default MovieDetails;
