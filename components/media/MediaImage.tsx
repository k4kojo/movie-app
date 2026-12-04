import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, View } from 'react-native';

import { getImageUrl } from '@/utils/formatters';

interface MediaImageProps {
  path?: string | null;
  className?: string;
  resizeMode?: 'cover' | 'contain' | 'stretch';
  icon?: keyof typeof Ionicons.glyphMap;
}

const MediaImage = ({
  path,
  className = '',
  resizeMode = 'cover',
  icon = 'image-outline',
}: MediaImageProps) => {
  if (!path) {
    return (
      <View className={`bg-dark-100 items-center justify-center ${className}`}>
        <Ionicons name={icon} size={32} color="#A8B5DB" />
      </View>
    );
  }

  return (
    <Image
      source={{ uri: getImageUrl(path) }}
      className={className}
      resizeMode={resizeMode}
    />
  );
};

export default MediaImage;
