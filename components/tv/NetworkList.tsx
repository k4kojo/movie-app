import { Text, View } from 'react-native';

import MediaImage from '@/components/media/MediaImage';
import SectionHeader from '@/components/media/SectionHeader';

type Network = TvShowDetails['networks'][number];

interface NetworkListProps {
  networks: Network[];
}

const NetworkList = ({ networks }: NetworkListProps) => {
  if (!networks.length) return null;

  return (
    <View className="mt-8">
      <SectionHeader title="Networks" />

      <View className="flex-row flex-wrap gap-3">
        {networks.map((network) => (
          <View key={network.id} className="w-[105px] items-center">
            <View className="w-full h-[65px] bg-white rounded-xl items-center justify-center px-3">
              {network.logo_path ? (
                <MediaImage
                  path={network.logo_path}
                  className="w-full h-10"
                  resizeMode="contain"
                />
              ) : (
                <Text className="text-primary font-bold text-xs text-center">
                  {network.name}
                </Text>
              )}
            </View>

            <Text
              className="text-light-200 text-xs mt-2 text-center"
              numberOfLines={2}
            >
              {network.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default NetworkList;
