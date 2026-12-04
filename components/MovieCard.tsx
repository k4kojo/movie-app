import { TMDB_CONFIG } from '@/services/api';
import { Link } from 'expo-router';
import { Image, Text, TouchableOpacity } from 'react-native';

const MovieCard = ({
  id,
  title,
  poster_path,
  vote_average,
  release_date,
  horizontal = false,
}: Movie) => {
  return (
    <Link href={`/movie/${id}`} asChild>
      <TouchableOpacity className={horizontal ? 'w-28 mb-4' : 'w-[30%] mb-4'}>
        <Image
          source={{
            uri: poster_path
              ? `${TMDB_CONFIG.IMAGE_BASE_URL}${poster_path}`
              : 'https://via.placeholder.com/600x400/1a1a1a/ffffff.png',
          }}
          className="w-full h-44 rounded-lg"
          resizeMode="cover"
        />

        <Text className="text-white text-sm font-bold mt-2" numberOfLines={2}>
          {title}
        </Text>

        {/* <View className="flex-row items-center justify-start gap-x-1 w-full">
          <Image source={icons.star} className="size-4" />
          <Text className="text-xs text-white font-bold uppercase">
            {Math.round(vote_average / 2)}
          </Text>
          <Text className="text-xs text-light-300 font-medium mt-1 ml-auto">
            {release_date?.split('-')[0]}
          </Text>
        </View> */}
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
