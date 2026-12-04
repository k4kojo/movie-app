import { Text, View } from 'react-native';

interface Genre {
  id: number;
  name: string;
}

interface GenreListProps {
  genres: Genre[];
}

const GenreList = ({ genres }: GenreListProps) => {
  if (!genres.length) return null;

  return (
    <View className="flex-row flex-wrap gap-2 mt-5">
      {genres.map((genre) => (
        <View
          key={genre.id}
          className="bg-accent/10 border border-accent/20 rounded-full px-4 py-2"
        >
          <Text className="text-accent text-xs font-medium">{genre.name}</Text>
        </View>
      ))}
    </View>
  );
};

export default GenreList;
