import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import MediaImage from './MediaImage';

interface MediaHeroProps {
  title: string;
  subtitle?: string;
  tagline?: string | null;
  posterPath: string | null;
  backdropPath: string | null;
  status: string;
  isActive?: boolean;
  isSaved: boolean;
  isSaving: boolean;
  isChecking?: boolean;
  onSave: () => void;
  onBack: () => void;
}

const MediaHero = ({
  title,
  subtitle,
  tagline,
  posterPath,
  backdropPath,
  status,
  isActive = false,
  isSaved,
  isSaving,
  isChecking = false,
  onSave,
  onBack,
}: MediaHeroProps) => {
  const insets = useSafeAreaInsets();

  const showSaved: boolean = isSaved || isSaving;

  return (
    <View>
      <View className="relative">
        <MediaImage
          path={backdropPath || posterPath}
          className="w-full h-[310px]"
        />

        <LinearGradient
          pointerEvents="none"
          colors={['transparent', '#03001480', '#030014']}
          locations={[0, 0.5, 1]}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 240,
          }}
        />

        <View
          className="absolute left-5 right-5 flex-row items-center justify-between z-10"
          style={{ top: insets.top + 10 }}
        >
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="w-11 h-11 rounded-full bg-black/50 items-center justify-center"
          >
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={onSave}
            disabled={isSaved || isSaving || isChecking}
            accessibilityRole="button"
            accessibilityLabel={isSaved ? 'Already saved' : 'Save to library'}
            className="w-11 h-11 rounded-full bg-black/50 items-center justify-center"
          >
            <Ionicons
              name={showSaved ? 'bookmark' : 'bookmark-outline'}
              size={23}
              color={showSaved ? '#AB8BFF' : '#FFFFFF'}
            />
          </Pressable>
        </View>
      </View>

      <View className="px-5 -mt-24">
        <View className="flex-row items-end gap-x-4">
          <MediaImage
            path={posterPath}
            className="w-[115px] h-[175px] rounded-xl border border-white/10"
          />

          <View className="flex-1 pb-2">
            <View
              className={`self-start flex-row items-center gap-x-2 rounded-full px-3 py-1.5 ${
                isActive ? 'bg-green-500/15' : 'bg-dark-100'
              }`}
            >
              <View
                className={`w-2 h-2 rounded-full ${
                  isActive ? 'bg-green-400' : 'bg-light-200'
                }`}
              />

              <Text
                className={`text-xs font-medium ${
                  isActive ? 'text-green-400' : 'text-light-200'
                }`}
              >
                {status || 'Unknown'}
              </Text>
            </View>

            <Text className="text-white font-bold text-2xl mt-3">{title}</Text>

            {!!subtitle && (
              <Text className="text-light-200 text-sm mt-2">{subtitle}</Text>
            )}

            {!!tagline && (
              <Text className="text-light-200 italic text-xs leading-5 mt-2">
                {tagline}
              </Text>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default MediaHero;
