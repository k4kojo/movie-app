import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

import { formatCountry } from '@/utils/formatters';
import MediaImage from './MediaImage';
import SectionHeader from './SectionHeader';

interface Company {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

interface CompanyListProps {
  companies: Company[];
}

const CompanyList = ({ companies }: CompanyListProps) => {
  if (!companies.length) return null;

  return (
    <View className="mt-8">
      <SectionHeader title="Production Companies" />

      <View className="gap-y-3">
        {companies.map((company) => (
          <View
            key={company.id}
            className="flex-row items-center gap-x-4 bg-dark-100 rounded-xl p-3"
          >
            <View className="w-14 h-14 bg-white rounded-lg items-center justify-center p-2">
              {company.logo_path ? (
                <MediaImage
                  path={company.logo_path}
                  className="w-full h-full"
                  resizeMode="contain"
                />
              ) : (
                <Ionicons name="business-outline" size={25} color="#030014" />
              )}
            </View>

            <View className="flex-1">
              <Text className="text-white font-semibold text-sm">
                {company.name}
              </Text>

              <Text className="text-light-200 text-xs mt-1">
                {company.origin_country
                  ? formatCountry(company.origin_country)
                  : 'Unknown'}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default CompanyList;
