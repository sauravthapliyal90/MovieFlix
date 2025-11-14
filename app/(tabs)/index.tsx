import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import fetchMoviesDetails from "@/services/api1";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import React, { useMemo } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  const { 
    data: movies,
    loading: movieLoading, 
    error: moviesError
  } = useFetch(() => fetchMoviesDetails());

  // normalize once (safe if movies is null/undefined)
  const showList = useMemo(() => {
    return (Array.isArray(movies) ? movies : []).map((m: any) => ({
      id: m?.show?.id ?? null,
      image: m?.show?.image?.medium ?? m?.show?.image?.original ?? null,
      rating: m?.show?.rating?.average ?? 9.1,
      title: m?.show?.name ?? "",
      premiered: m?.show?.premiered ?? null,
    })).filter(s => s.id !== null); // drop any items missing id
  }, [movies]);

 console.log("Normalized showList:", showList);
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        {movieLoading ? (
          <ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center" />
        ) : moviesError ? (
          <Text>Error: {moviesError?.message}</Text>
        ) : (
          <View className="flex-1 mt-5">
            <SearchBar onPress={() => router.push("/search")} placeholder="Search for a movie" />

            <>
              <Text className="text-white text-lg font-bold mt-5 mb-3">Popular Movies</Text>

              <FlatList
                data={showList}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                  console.log("Rendering MovieCardr", item),
                  <MovieCard { ...item } />
                )}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 10,
                }}
                className="mt-2 pb-32"
                scrollEnabled={false}
              />
            </>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
