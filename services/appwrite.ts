import {
  Client,
  Databases,
  ID,
  Models,
  Query,
  TablesDB,
} from 'react-native-appwrite';
import { TMDB_CONFIG } from './api';

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
const SAVED_MOVIES_TABLE_ID: string =
  process.env.EXPO_PUBLIC_APPWRITE_SAVED_MOVIES_TABLE_ID!;

const client = new Client()
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new Databases(client);

const tablesDB = new TablesDB(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal('searchTerm', query),
    ]);

    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];

      await database.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existingMovie.$id,
        {
          count: existingMovie.count + 1,
        },
      );
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        title: movie.title,
        poster_url: `${TMDB_CONFIG.IMAGE_BASE_URL}${movie.poster_path}`,
      });
    }
  } catch (error) {
    console.error('Error updating search count:', error);
    throw error;
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc('count'),
    ]);

    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    if (error instanceof Error && 'type' in error) {
      console.log('Appwrite error type:', error.type);
    }
    return undefined;
  }
};

type savedMovieRow = Models.Row & SavedMovie;

export const fetchSavedMovies = async (): Promise<savedMovieRow[]> => {
  const result = await tablesDB.listRows<savedMovieRow>({
    databaseId: DATABASE_ID,
    tableId: SAVED_MOVIES_TABLE_ID,
  });

  return result.rows;
};
