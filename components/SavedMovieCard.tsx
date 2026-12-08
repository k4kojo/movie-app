import { icons } from '@/constants/icons';
import { Link } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const SavedMovieCard = ({
  id,
  title,
  poster_path,
  vote_average,
  release_date,
}: SaveableMedia) => {
  return (
    <Link href={`/movie/${id}`} asChild>
      <TouchableOpacity className="w-[30%] mb-4">
        <Image
          source={{
            uri:
              poster_path ||
              'https://via.placeholder.com/600x400/1a1a1a/ffffff.png',
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />

        <Text className="text-white text-sm font-bold mt-2" numberOfLines={1}>
          {title}
        </Text>

        <View className="flex-row items-center justify-start gap-x-1 w-full">
          <Image source={icons.star} className="size-4" />
          <Text className="text-xs text-white font-bold uppercase">
            {typeof vote_average === 'number'
              ? Math.round(vote_average / 2)
              : '—'}
          </Text>
          <Text className="text-xs text-light-300 font-medium mt-1 ml-auto">
            {release_date?.split('-')[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default SavedMovieCard;
