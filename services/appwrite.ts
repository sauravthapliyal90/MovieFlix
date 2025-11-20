// track the search made by user

import { Client, Databases, ID, Query } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;
const FAVORITE_ID = process.env.EXPO_PUBLIC_APPWRITE_FAVORITE_TABLE_ID!;
// console.log("IDssss",DATABASE_ID,TABLE_ID)

const client = new Client()
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!) // API Endpoint
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!); // project ID

const database = new Databases(client);

export const updateSearchCount = async (query: string, movie: TVMazeShow) => {
    // console.log("i m innnn", movie)
    try {
        const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
            Query.equal("search_term", query) && Query.equal("movie_id", movie.id)
        ]);

        if (result.total > 0) {
            const existingMovie = result.documents[0];

            await database.updateDocument(
                DATABASE_ID,
                TABLE_ID,
                existingMovie.$id,
                {
                    count: existingMovie.count + 1
                }
            );
        } else {
            await database.createDocument(
                DATABASE_ID,
                TABLE_ID,
                ID.unique(),
                {
                    search_term: query,
                    movie_id: movie?.id ?? null,
                    title: movie?.title ?? null,
                    count: 1,
                    poster_url: movie?.image ?? null
                }
            )
        }
    } catch (error) {
        console.error("Error updating search count:", error);
    }
    // check if a record already exists for the search query
    // if a record exists, update the count
    // if a record does not exist, create a new record with count 1


}

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
    try {

        const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
            Query.limit(5),
            Query.orderDesc("count")
        ]);

        return result.documents as unknown as TrendingMovie[];

    } catch (error) {
        console.log("Error fetching trending movies:", error);
        return undefined;
    }
}


export const postFavoriteMovies = async (movie: TVMazeShow) => {
    // console.log("movie data", movie)
    try {
        console.log("movievv",movie)
        await database.createDocument(
            DATABASE_ID,
            FAVORITE_ID,
            ID.unique(),
            {
                movie_id: movie?.id ?? null,
                title: movie?.title ?? null,
                poster_url: movie?.image ?? null,
                premiered: movie?.premiered ?? null,
                rating: movie?.rating ?? null
            }
        )
    } catch (error) {
        console.error("Error adding favorites:", error);
    }
}

export const getAllFavoriteMovies = async () => {
    try {

        const result = await database.listDocuments(DATABASE_ID, FAVORITE_ID);

        return result.documents as unknown as FavoriteMovies[];

    } catch (error) {
        console.log("Error fetching all favorite movie", error);
        return undefined;
    }
}

export const getFavoriteMovies = async (id: number) => {
    try {

        const response = await database.listDocuments(DATABASE_ID, FAVORITE_ID, [
            Query.equal("movie_id", id)
        ]);
        console.log("totalllll",typeof response.total)
        const result = response.total 
        return result;
    } catch (error) {
        console.log("error fetching favorite movie", error)
    }
}

export const deleteFavoriteMovies = async (id: number) => {
    try {

        const response = await database.listDocuments(DATABASE_ID, FAVORITE_ID, [
            Query.equal("movie_id", id)
        ]);

        // If no matching documents, return 0
        const docs = response.documents;
        if (!docs || docs.length === 0) {
            return 0;
        }

        // Delete each matching document by its $id
        for (const doc of docs) {
           const delResponse = await database.deleteDocument(DATABASE_ID, FAVORITE_ID, doc.$id);
           console.log("deleteResponse",delResponse);
           
        }

        return docs.length;
    } catch (error) {
        console.log("error deleting favorite movie", error)
    }
}