import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import SectionHeader from './SectionHeader';

const ExpandableOverview = ({ overview }: { overview: string | null }) => {
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);

  const description = overview || 'No overview available.';

  return (
    <View className="mt-8">
      <SectionHeader title="Overview" />

      <Text
        className="text-light-200 text-sm leading-7"
        numberOfLines={expanded ? undefined : 4}
        onTextLayout={({ nativeEvent }) => {
          if (nativeEvent.lines.length > 4) {
            setCanExpand(true);
          }
        }}
      >
        {description}
      </Text>

      {(canExpand || description.length > 180) && (
        <Pressable
          onPress={() => setExpanded((prev) => !prev)}
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          className="flex-row items-center gap-x-1 mt-2 self-start"
        >
          <Text className="text-accent font-semibold text-sm">
            {expanded ? 'Read less' : 'Read more'}
          </Text>

          <Ionicons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={15}
            color="#AB8BFF"
          />
        </Pressable>
      )}
    </View>
  );
};

export default ExpandableOverview;
