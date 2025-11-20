import { icons } from "@/constants/icons";
import { fetchMoviesDetails } from "@/services/api1";
import { deleteFavoriteMovies, getFavoriteMovies, postFavoriteMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';


interface MovieInfoProps {
  label: string;
  value: string | number | null | undefined;
}

const MovieInfo = ({ label, value }: MovieInfoProps
) => (
  <View className="flex-col items-start justify-center mt-5 mr-1">
    <Text className="text-light-200 text-md font-normal">{label}:</Text>
    <Text className="text-light-100 font-bold text-sm mt-2 ">{value ?? 'N/A'}</Text>
  </View>
);

const MovieDetails = () => {

 const [ isSaved, setIsSaved ] = useState(false);
 const [ isSaving, setIsSaving ] = useState(false);

  const { id } = useLocalSearchParams() as { id?: string | number };

  const { data: movie, loading, error } = useFetch(() => fetchMoviesDetails(id as string | number));
  // console.log("Movie Details:", movie);
  

   const showItem = useMemo(() => {
  if (!movie || typeof movie !== "object") return null;
  const m = movie.show ?? movie; // if API wraps inside movie.show, otherwise use movie directly
  return {
    id: m?.id ?? null,
    image: m?.image?.medium ?? m?.image?.original ?? null,
    rating: m?.rating?.average ?? 9.1,
    title: m?.name ?? "",
    premiered: m?.premiered ?? null,
  };
}, [movie]);


const checkIsSaved = async () => {
    if (!id) return;
    const result = await getFavoriteMovies(Number(id));
    const bool = (result ?? 0) > 0;
    // console.log("boolean",bool)
    setIsSaved(bool);
};
useEffect(() => {
    checkIsSaved();
   
}, [id]);

const handleToggle = async() => {
try {
  
  setIsSaving(true);
  console.log("checling issaved",isSaved);
  if(isSaved){
    const result = await deleteFavoriteMovies(Number(id));
    
    
    setIsSaved(false)
  }else{
    if (showItem) {
      const result = await postFavoriteMovies(showItem);
      setIsSaved(true);
    }
  }
} catch (error) {
  console.log("error in handletoggle",error);
  
}finally{
  setIsSaving(false)
}
  
}


  //Image typesafe
  let image = movie?.image;

  let imageUrl: string | null = null;

  if (typeof image === "string") {
    imageUrl = image;
  } else if (image && typeof image === "object") {
    imageUrl = image.original ?? image.medium ?? null;
  }
  // choose correct image source
  const posterSource =
    imageUrl && typeof imageUrl === "string"
      ? { uri: imageUrl }
      : icons.star;

  //  console.log("Poster Source:", posterSource);


  // summary may contain HTML tags, so we might want to strip them out for better display
  const clearSummary = movie?.summary.replace(/<[^>]+>/g, '') || 'N/A';


  return (
    <View className='bg-primary flex-1'>
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <Pressable
          className="absolute z-10 bg-black/40 left-8 rounded-full p-2 top-14"
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={30} color="white" />
        </Pressable>

        <Pressable 
           className={`  ${isSaving ? "bg-gray-400" : "bg-black/40"} rounded-full p-3 absolute top-14 right-8 z-10`}
           onPress={handleToggle}
           disabled={isSaving}>
           <Ionicons name={isSaving ? "hourglass" : isSaved ? "bookmark" : "bookmark-outline"} size={28} color="white" />
        </Pressable>
        
        {/* <View className=" backdrop-blur-lg bg-black/40 rounded-full p-3 absolute top-14 right-8 z-10  flex justify-center items-center ">
          <Image source={icons.save} className=" size-8" tintColor="white" />
        </View> */}

        <View>
          <Image source={posterSource} className="w-full h-[550px]" resizeMode="stretch" />
        </View>

        <View >


        </View>

        <View className="flex-col item-start justify-center mt-5 px-5">
          <View>

            <Text className="text-white text-2xl font-bold">
              {movie?.name}
            </Text>

            <View className="flex-row item-center gap-x-1 mt-2">
              <Text className="text-light-200 text-md mr-1">
                {movie?.premiered?.split('-')[0]}
              </Text>
              <Text className="text-light-200 text-md">• {movie?.runtime}min
              </Text>
            </View>
          </View>

          <View className="flex-row items-center bg-dark-100 px-2 py-1 w-[155px] rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className='size-4' />
            <Text className="text-white text-sm font-bold">{movie?.rating.average ?? 9}/10</Text>
            <Text className="text-sm text-light-200">({movie?.externals.thetvdb ?? 25000} votes)</Text>
          </View>

          <MovieInfo label="Overview" value={clearSummary} />

          <View className="flex flex-row justify-between w-2/3">
            <MovieInfo label="Genre" value={movie?.genres.join(' - ')} />
            <MovieInfo label="Language" value={movie?.language} />
          </View>
        </View>
      </ScrollView>

      <Pressable className="aboslute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row item-center justify-center z-50" onPress={router.back} >
        <Image source={icons.arrow} className="size-5 mr-1 mt-0.5 rotate-180" tintColor="#fff" />
        <Text className="text-white text-base font-semibold">Go back</Text>
      </Pressable>
    </View>
  )
}

export default MovieDetails;