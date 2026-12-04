import { Ionicons } from '@expo/vector-icons';
import { Image, Text, View } from 'react-native';

import { TMDB_CONFIG } from '@/services/api';

type SeasonCardProps = TvShowDetails['seasons'][number];

const SeasonCard = ({
  name,
  poster_path,
  episode_count,
  air_date,
}: SeasonCardProps) => {
  const getImageUrl = (path: string) => `${TMDB_CONFIG.IMAGE_BASE_URL}${path}`;

  return (
    <View className="w-[125px] mr-4">
      {poster_path ? (
        <Image
          source={{ uri: getImageUrl(poster_path) }}
          className="w-full h-[185px] rounded-xl"
          resizeMode="cover"
        />
      ) : (
        <View className="w-full h-[185px] rounded-xl bg-dark-100 items-center justify-center">
          <Ionicons name="tv-outline" size={35} color="#A8B5DB" />
        </View>
      )}

      <Text className="text-white font-semibold text-sm mt-3" numberOfLines={1}>
        {name}
      </Text>

      <Text className="text-light-200 text-xs mt-1">
        {episode_count} {episode_count === 1 ? 'episode' : 'episodes'}
      </Text>

      <Text className="text-light-200 text-xs mt-1">
        {air_date?.split('-')[0] || 'TBA'}
      </Text>
    </View>
  );
};

export default SeasonCard;
