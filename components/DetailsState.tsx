import Ionicons from '@expo/vector-icons/Ionicons';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

interface DetailsStateProps {
  loading?: boolean;
  error?: Error | null;
  onRetry?: () => void;
  onBack?: () => void;
}

const DetailsState = ({
  loading = false,
  error,
  onRetry,
  onBack,
}: DetailsStateProps) => {
  if (loading) {
    return (
      <View className="flex-1 bg-primary items-center justify-center">
        <ActivityIndicator size="large" color="#AB8BFF" />

        <Text className="text-light-200 text-sm mt-4">Loading details...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary items-center justify-center px-8">
      <Ionicons name="alert-circle-outline" size={60} color="#AB8BFF" />

      <Text className="text-white font-bold text-xl mt-5">
        Something went wrong
      </Text>

      <Text className="text-light-200 text-center text-sm leading-6 mt-3">
        {error?.message || 'Unable to load details.'}
      </Text>

      {!!onRetry && (
        <Pressable
          onPress={onRetry}
          className="bg-accent rounded-xl px-8 py-4 mt-6"
        >
          <Text className="text-primary font-bold">Try Again</Text>
        </Pressable>
      )}

      {!!onBack && (
        <Pressable onPress={onBack} className="mt-5">
          <Text className="text-light-200">Go Back</Text>
        </Pressable>
      )}
    </View>
  );
};

export default DetailsState;
