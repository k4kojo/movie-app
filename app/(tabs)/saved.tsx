import { useState } from 'react';
import { FlatList, Image, View } from 'react-native';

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

  console.log(movies, moviesLoading, moviesError, loadMovies);
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <View className="flex-col items-center justify-center px-5">
        <View className="w-full flex-row mt-20 justify-center items-center">
          <Image source={icons.logo} className="w-10 h-10" />
        </View>

        <View className="w-full my-10">
          <SearchBar
            onPress={() => {}}
            placeholder="Search movies..."
            value={searchQuery}
            onChangeText={() => {}}
          />
        </View>
      </View>

      <FlatList
        data={movies ?? []}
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
      />

      {/* <SearchBar
        onPress={() => {}}
        placeholder="Search movies..."
        value=""
        onChangeText={() => {}}
      /> */}
    </View>
  );
};

export default Saved;
