import { icons } from '@/constants/icons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Pressable, TextInput, View } from 'react-native';

interface Props {
  onPress?: () => void;
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onClear?: () => void;
}

const SearchBar = ({
  onPress,
  placeholder,
  value,
  onChangeText,
  onClear,
}: Props) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#AB8BFF"
      />
      <TextInput
        placeholder={placeholder}
        onPress={onPress}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#A8b5DB"
        className="flex-1 ml-2 text-white"
      />
      {onClear && value && (
        <Pressable
          onPress={onClear}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={8}
          className="ml-2"
        >
          <Ionicons name="close-outline" size={15} color="#A8b5DB" />
        </Pressable>
      )}
    </View>
  );
};

export default SearchBar;
