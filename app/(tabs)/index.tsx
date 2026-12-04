import { Link, useRouter } from 'expo-router';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import MovieCard from '@/components/MovieCard';
import SearchBar from '@/components/SearchBar';
import TrendingCard from '@/components/TrendingCard';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';

import useFetch from '@/hooks/useFetch';
import {
  fetchPopularMovies,
  fetchPopularTvShows,
  type PopularTvShow,
} from '@/services/api';
import { getTrendingMovies } from '@/services/appwrite';

export default function Index() {
  const router = useRouter();

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(getTrendingMovies);

  const fetchDetails = useCallback(() => fetchPopularMovies({ query: '' }), []);

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(fetchDetails);

  const { data: popularTvShows } =
    useFetch<PopularTvShow[]>(fetchPopularTvShows);

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: '100%', paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        {moviesLoading || trendingLoading ? (
          <ActivityIndicator size="large" color="#AB8BFF" className="mt-10" />
        ) : moviesError || trendingError ? (
          <Text>Error: {moviesError?.message || trendingError?.message}</Text>
        ) : (
          <View className="flex-1 mt-5">
            <SearchBar
              onPress={() => {
                router.push('/search');
              }}
              placeholder="Search movies or TV shows"
            />

            {trendingMovies && (
              <View className="mt-10">
                <Text className="text-lg text-white font-bold mb-3">
                  Trending
                </Text>

                <FlatList
                  data={trendingMovies}
                  renderItem={({ item, index }) => (
                    <TrendingCard movie={item} index={index} />
                  )}
                  keyExtractor={(item) => item.$id}
                  horizontal
                  ItemSeparatorComponent={() => {
                    return <View className="w-4" />;
                  }}
                  showsHorizontalScrollIndicator={false}
                  className="mb-5"
                  contentContainerStyle={{
                    paddingRight: 5,
                  }}
                />
              </View>
            )}

            <>
              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Popular TV Shows
              </Text>

              <FlatList<PopularTvShow>
                data={popularTvShows ?? []}
                key="popular-tv-horizontal"
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                ItemSeparatorComponent={() => <View className="w-4" />}
                renderItem={({ item }) => (
                  <Link
                    href={{
                      pathname: '/tv/[id]',
                      params: { id: String(item.id) },
                    }}
                    asChild
                  >
                    <TouchableOpacity className="w-28">
                      {item.poster_path ? (
                        <Image
                          source={{
                            uri:
                              'https://image.tmdb.org/t/p/w185' +
                              item.poster_path,
                          }}
                          className="h-44 w-28 rounded-lg"
                          resizeMode="cover"
                        />
                      ) : (
                        <View className="h-44 w-28 items-center justify-center rounded-lg bg-gray-800">
                          <Text className="text-white">No poster</Text>
                        </View>
                      )}
                      <Text className="mt-2 text-white" numberOfLines={2}>
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  </Link>
                )}
              />

              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Popular Movies
              </Text>

              <FlatList
                data={movies}
                renderItem={({ item }) => <MovieCard {...item} horizontal />}
                keyExtractor={(item) => item.id.toString()}
                key="popular-movies-horizontal"
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View className="w-4" />}
                className="mt-2 pb-32"
              />
            </>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
