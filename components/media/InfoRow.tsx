import { Text, View } from 'react-native';

interface InfoRowProps {
  label: string;
  value?: string | number | null;
  last?: boolean;
}

const InfoRow = ({ label, value, last = false }: InfoRowProps) => (
  <View
    className={`flex-row items-start justify-between gap-x-4 py-4 ${
      last ? '' : 'border-b border-white/5'
    }`}
  >
    <Text className="text-light-200 text-sm">{label}</Text>

    <Text className="flex-1 text-white text-sm font-medium text-right">
      {value == null || value === '' ? 'N/A' : value}
    </Text>
  </View>
);

export default InfoRow;
