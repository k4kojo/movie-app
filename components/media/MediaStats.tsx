import Ionicons from '@expo/vector-icons/Ionicons';
import { Fragment } from 'react';
import { Text, View } from 'react-native';

export interface MediaStat {
  icon: keyof typeof Ionicons.glyphMap;
  value: string | number;
  label: string;
  color?: string;
}

interface MediaStatsProps {
  stats: MediaStat[];
  voteCount?: number;
}

const MediaStats = ({ stats, voteCount }: MediaStatsProps) => (
  <View className="mt-6">
    <View className="flex-row items-center bg-dark-100 rounded-2xl py-5">
      {stats.map((stat, index) => (
        <Fragment key={stat.label}>
          {index > 0 && <View className="w-px h-12 bg-white/10" />}

          <View className="flex-1 items-center gap-y-2">
            <Ionicons
              name={stat.icon}
              size={20}
              color={stat.color || '#AB8BFF'}
            />

            <Text
              className="text-white font-bold text-base"
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {stat.value}
            </Text>

            <Text className="text-light-200 text-xs">{stat.label}</Text>
          </View>
        </Fragment>
      ))}
    </View>

    {voteCount !== undefined && (
      <Text className="text-light-200 text-xs text-center mt-3">
        Based on {voteCount.toLocaleString()} votes
      </Text>
    )}
  </View>
);

export default MediaStats;
