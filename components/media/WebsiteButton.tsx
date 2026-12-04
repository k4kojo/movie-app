import Ionicons from '@expo/vector-icons/Ionicons';
import { Alert, Linking, Pressable, Text } from 'react-native';

interface WebsiteButtonProps {
  url?: string | null;
}

const WebsiteButton = ({ url }: WebsiteButtonProps) => {
  if (!url || !/^https?:\/\//i.test(url)) return null;

  const handleOpenWebsite = async () => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Unable to open website', 'Please try again later.');
    }
  };

  return (
    <Pressable
      onPress={handleOpenWebsite}
      accessibilityRole="link"
      className="flex-row items-center justify-center gap-x-3 border border-accent/40 rounded-xl py-4 mt-8"
    >
      <Ionicons name="globe-outline" size={21} color="#AB8BFF" />

      <Text className="text-accent font-semibold text-sm">
        Visit Official Website
      </Text>

      <Ionicons name="open-outline" size={16} color="#AB8BFF" />
    </Pressable>
  );
};

export default WebsiteButton;
