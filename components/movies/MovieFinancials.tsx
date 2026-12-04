import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

import SectionHeader from '@/components/media/SectionHeader';
import { formatCurrency } from '@/utils/formatters';

interface MovieFinancialsProps {
  budget: number;
  revenue: number;
}

const MovieFinancials = ({ budget, revenue }: MovieFinancialsProps) => {
  if (budget <= 0 && revenue <= 0) return null;

  return (
    <View className="mt-8">
      <SectionHeader title="Box Office" />

      <View className="flex-row gap-x-3">
        <View className="flex-1 bg-dark-100 rounded-2xl p-4">
          <Ionicons name="wallet-outline" size={24} color="#AB8BFF" />

          <Text className="text-light-200 text-sm mt-3">Budget</Text>

          <Text className="text-white font-bold text-2xl mt-2">
            {formatCurrency(budget)}
          </Text>
        </View>

        <View className="flex-1 bg-dark-100 rounded-2xl p-4">
          <Ionicons name="trending-up-outline" size={24} color="#6EE7B7" />

          <Text className="text-light-200 text-sm mt-3">Revenue</Text>

          <Text className="text-white font-bold text-2xl mt-2">
            {formatCurrency(revenue)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default MovieFinancials;
