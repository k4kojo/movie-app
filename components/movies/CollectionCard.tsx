import { Text, View } from 'react-native';

import MediaImage from '@/components/media/MediaImage';
import SectionHeader from '@/components/media/SectionHeader';

type Collection = NonNullable<MovieDetails['belongs_to_collection']>;

interface CollectionCardProps {
  collection?: Collection | null;
}

const CollectionCard = ({ collection }: CollectionCardProps) => {
  if (!collection) return null;

  return (
    <View className="mt-8">
      <SectionHeader title="Part of a Collection" />

      <View className="bg-dark-100 rounded-2xl overflow-hidden">
        <MediaImage
          path={collection.backdrop_path || collection.poster_path}
          className="w-full h-[180px]"
        />

        <View className="p-4">
          <Text className="text-white font-bold text-lg">
            {collection.name}
          </Text>

          <Text className="text-light-200 text-sm mt-2">
            Part of a movie series
          </Text>
        </View>
      </View>
    </View>
  );
};

export default CollectionCard;
