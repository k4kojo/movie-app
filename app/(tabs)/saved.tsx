import { useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';

import SavedMovieCard from '@/components/SavedMovieCard';
import SearchBar from '@/components/SearchBar';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { fetchSavedMovies } from '@/services/appwrite';
import useFetch from '@/services/useFetch';

const Saved = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
    refetch: loadMovies,
    reset,
  } = useFetch(fetchSavedMovies);

  const normalizedQuery: string = searchQuery.trim().toLowerCase();
  const filteredMovies: NonNullable<typeof movies> = (movies ?? []).filter(
    (movie) => movie.title.toLowerCase().includes(normalizedQuery),
  );

  console.log(movies, moviesLoading, moviesError, loadMovies);
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <View className="flex-col items-center justify-center px-5">
        <View className="w-full flex-row mt-20 justify-center items-center">
          <Image source={icons.logo} className="w-10 h-10" />
        </View>

        <View className="w-full mt-10 mb-5">
          <SearchBar
            onPress={() => {}}
            placeholder="Search your library..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View className="flex-row items-center justify-start gap-x-2 w-full mb-10">
          <View className="bg-purple-300 rounded-full px-4 py-2">
            <Text className="text-[#1C1032]">All</Text>
          </View>
          <View className="bg-purple-300 rounded-full px-5 py-2">
            <Text className="text-[#1C1032]">Movies</Text>
          </View>
          <View className="bg-purple-300 rounded-full px-5 py-2">
            <Text className="text-[#1C1032]">TV</Text>
          </View>
          <View className="ml-auto">
            <Text className="text-white">{filteredMovies.length} titles</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={filteredMovies}
        renderItem={({ item }) => <SavedMovieCard {...item} />}
        keyExtractor={(item) => item.$id.toString()}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'flex-start',
          gap: 20,
          marginBottom: 10,
          paddingRight: 5,
        }}
        contentContainerStyle={{ padding: 15, paddingBottom: 100 }}
        ListEmptyComponent={
          !moviesLoading && !moviesError && normalizedQuery.length > 0 ? (
            <Text className="px-5 mt-6 text-center text-white">
              No saved movies match your search. Check your spelling or try
              different keywords.
            </Text>
          ) : null
        }
      />
    </View>
  );
};

export default Saved;
