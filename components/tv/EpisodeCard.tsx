import { Ionicons } from '@expo/vector-icons';
import { Image, Text, View } from 'react-native';

import { TMDB_CONFIG } from '@/services/api';
import { LinearGradient } from 'expo-linear-gradient';

type Episode = NonNullable<TvShowDetails['last_episode_to_air']>;

interface EpisodeCardProps {
  episode: Episode;
  upcoming?: boolean;
}

const EpisodeCard = ({ episode, upcoming = false }: EpisodeCardProps) => {
  const getImageUrl = (path: string) => `${TMDB_CONFIG.IMAGE_BASE_URL}${path}`;

  const formatDate = (date?: string | null): string => {
    if (!date) return 'TBA';

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return 'TBA';

    return parsedDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDaysUntil = (date?: string): number | null => {
    if (!date) return null;

    const targetDate = new Date(`${date}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(targetDate.getTime())) return null;

    const targetDay = Date.UTC(
      targetDate.getFullYear(),
      targetDate.getMonth(),
      targetDate.getDate(),
    );

    const currentDay = Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    return Math.round((targetDay - currentDay) / (1000 * 60 * 60 * 24));
  };

  const daysUntil = upcoming ? getDaysUntil(episode.air_date) : null;

  return (
    <View className="bg-dark-100 rounded-2xl overflow-hidden">
      {episode.still_path ? (
        <View className="relative">
          <Image
            source={{ uri: getImageUrl(episode.still_path) }}
            className="w-full h-[200px]"
            resizeMode="cover"
          />

          <LinearGradient
            colors={['transparent', '#00000090']}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 70,
            }}
          />

          <View className="absolute bottom-3 left-3 bg-black/60 rounded-lg px-3 py-1.5">
            <Text className="text-white text-xs font-semibold">
              S{episode.season_number} • E{episode.episode_number}
            </Text>
          </View>
        </View>
      ) : (
        <View className="h-[130px] bg-dark-200 items-center justify-center">
          <Ionicons
            name={upcoming ? 'calendar-outline' : 'tv-outline'}
            size={40}
            color="#AB8BFF"
          />
        </View>
      )}

      <View className="p-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-accent text-xs font-semibold">
            SEASON {episode.season_number} • EPISODE {episode.episode_number}
          </Text>

          {!upcoming && episode.vote_count > 0 && (
            <View className="flex-row items-center gap-x-1">
              <Ionicons name="star" size={14} color="#FACC15" />

              <Text className="text-white text-sm font-medium">
                {episode.vote_average.toFixed(1)}
              </Text>
            </View>
          )}
        </View>

        <Text className="text-white text-lg font-bold mt-2">
          {episode.name || 'Untitled Episode'}
        </Text>

        <View className="flex-row items-center gap-x-2 mt-2">
          <Ionicons name="calendar-outline" size={15} color="#A8B5DB" />

          <Text className="text-light-200 text-sm">
            {formatDate(episode.air_date)}
          </Text>
        </View>

        {!!episode.overview && (
          <Text
            className="text-light-200 text-sm leading-6 mt-3"
            numberOfLines={4}
          >
            {episode.overview}
          </Text>
        )}

        {upcoming && daysUntil !== null && daysUntil >= 0 && (
          <View className="flex-row items-center justify-between border-t border-white/10 pt-4 mt-4">
            <Text className="text-light-200 text-sm">Next episode airs</Text>

            <Text className="text-accent font-bold text-base">
              {daysUntil === 0
                ? 'Today'
                : daysUntil === 1
                  ? 'Tomorrow'
                  : `In ${daysUntil} days`}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default EpisodeCard;
