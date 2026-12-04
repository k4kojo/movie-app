import {
  Account,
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
const account: Account = new Account(client);

export const ensureSession = async (): Promise<void> => {
  try {
    await account.get();
  } catch (error: unknown) {
    if (
      typeof error !== 'object' ||
      error === null ||
      !('code' in error) ||
      error.code !== 401
    ) {
      throw error;
    }

    await account.createAnonymousSession();
  }
};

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

export const saveMovie = async (
  movie: MovieDetails,
): Promise<savedMovieRow> => {
  await ensureSession();

  const data: SavedMovie = {
    movie_id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path
      ? `${TMDB_CONFIG.IMAGE_BASE_URL}${movie.poster_path}`
      : null,
    vote_average: movie.vote_average,
    release_date: movie.release_date,
    media_type: movie.media_type,
  };

  return tablesDB.createRow<savedMovieRow>({
    databaseId: DATABASE_ID,
    tableId: SAVED_MOVIES_TABLE_ID,
    rowId: ID.unique(),
    data,
  });
};

export const fetchSavedMovies = async (): Promise<savedMovieRow[]> => {
  await ensureSession();

  const result = await tablesDB.listRows<savedMovieRow>({
    databaseId: DATABASE_ID,
    tableId: SAVED_MOVIES_TABLE_ID,
  });

  return result.rows;
};

export const isMovieSaved = async (movieId: number): Promise<boolean> => {
  await ensureSession();

  const result: Models.RowList<savedMovieRow> =
    await tablesDB.listRows<savedMovieRow>({
      databaseId: DATABASE_ID,
      tableId: SAVED_MOVIES_TABLE_ID,
      queries: [Query.equal('movie_id', movieId), Query.limit(1)],
    });

  return result.rows.length > 0;
};
