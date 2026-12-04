import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from 'react-native';

import SavedMovieCard from '@/components/SavedMovieCard';
import SearchBar from '@/components/SearchBar';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import useFetch from '@/hooks/useFetch';
import { fetchSavedMovies } from '@/services/appwrite';

const Saved = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'movie' | 'tv'
  >('all');

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
    refetch: loadSavedMovies,
  } = useFetch(fetchSavedMovies);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredMovies: NonNullable<typeof movies> = (movies ?? []).filter(
    (movie) => {
      const mediaType: 'movie' | 'tv' =
        movie.media_type === 'tv' ? 'tv' : 'movie';
      const matchesCategory: boolean =
        selectedCategory === 'all' || selectedCategory === mediaType;
      const matchesTitle: boolean = movie.title
        .toLowerCase()
        .includes(normalizedQuery);

      return matchesCategory && matchesTitle;
    },
  );

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <View className="flex-col items-center justify-center px-5">
        <View className="w-full flex-row mt-20 justify-center items-center">
          <Image source={icons.logo} className="w-10 h-10" />
        </View>

        <View className="w-full mt-10 mb-5">
          <SearchBar
            placeholder="Search your library..."
            value={searchQuery}
            onClear={() => {
              setSearchQuery('');
              setShowSuggestions(false);
            }}
            onChangeText={(text: string) => {
              setSearchQuery(text);
              setShowSuggestions(true);
            }}
          />
          {showSuggestions &&
            normalizedQuery.length > 0 &&
            filteredMovies.length > 0 && (
              <View className="mt-2 overflow-hidden rounded-xl bg-dark-200">
                {filteredMovies.slice(0, 5).map((movie) => (
                  <Text
                    key={movie.$id}
                    accessibilityRole="button"
                    onPress={() => {
                      setSearchQuery(movie.title);
                      setShowSuggestions(false);
                    }}
                    className="px-4 py-3 text-white"
                    numberOfLines={1}
                  >
                    {movie.title}
                  </Text>
                ))}
              </View>
            )}
        </View>

        <View className="flex-row items-center justify-start gap-x-2 w-full mb-5">
          {(
            [
              { value: 'all', label: 'All' },
              { value: 'movie', label: 'Movies' },
              { value: 'tv', label: 'TV' },
            ] as const
          ).map(({ value, label }) => (
            <Pressable
              key={value}
              onPress={() => setSelectedCategory(value)}
              accessibilityRole="button"
              accessibilityState={{ selected: selectedCategory === value }}
              className={`rounded-full px-4 py-2 ${
                selectedCategory === value ? 'bg-purple-300' : 'bg-dark-200'
              }`}
            >
              <Text
                className={
                  selectedCategory === value ? 'text-[#1C1032]' : 'text-white'
                }
              >
                {label}
              </Text>
            </Pressable>
          ))}
          <View className="ml-auto">
            <Text className="text-white">
              {filteredMovies.length} result
              {filteredMovies.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>
      </View>

      {moviesLoading ? (
        <ActivityIndicator size="large" color="#AB8BFF" className="mt-10" />
      ) : moviesError ? (
        <Text>Error: {moviesError?.message}</Text>
      ) : (
        <FlatList
          data={filteredMovies}
          renderItem={({ item }) => <SavedMovieCard {...item} />}
          keyExtractor={(item) => item.$id.toString()}
          refreshing={moviesLoading}
          onRefresh={loadSavedMovies}
          numColumns={3}
          columnWrapperStyle={{
            justifyContent: 'flex-start',
            gap: 20,
            marginBottom: 10,
            paddingRight: 5,
          }}
          contentContainerStyle={{ padding: 15, paddingBottom: 100 }}
          ListEmptyComponent={
            !moviesLoading && !moviesError ? (
              <Text className="px-5 mt-6 text-center text-white">
                No saved movies found. Start adding your favorite movies to your
                library!
              </Text>
            ) : !moviesLoading && !moviesError && normalizedQuery.length > 0 ? (
              <Text className="px-5 mt-6 text-center text-white">
                No saved movies match your search. Check your spelling or try
                different keywords.
              </Text>
            ) : null
          }
        />
      )}
    </View>
  );
};

export default Saved;
