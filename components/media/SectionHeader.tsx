import { Text, View } from 'react-native';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => (
  <View className="flex-row items-center justify-between mb-4">
    <Text className="text-white font-bold text-xl">{title}</Text>

    {!!subtitle && <Text className="text-accent text-sm">{subtitle}</Text>}
  </View>
);

export default SectionHeader;
