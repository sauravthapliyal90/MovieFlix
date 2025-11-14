import { icons } from '@/constants/icons'
import { Link } from 'expo-router'
import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'

const MovieCard = ({ id, image, title, rating, premiered }: Movie) => {
 console.log("Moviecard props:", typeof image);

  let imageUrl: string | null = null;

  if (typeof image === "string") {
    imageUrl = image;
  } else if (image && typeof image === "object") {
    imageUrl = image.medium ?? image.original ?? null;
  }

  // choose correct image source
  const posterSource =
    imageUrl && typeof imageUrl === "string"
      ? { uri: imageUrl }
      : icons.star;

 
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image 
            source={posterSource}
            className='w-full h-52 rounded-lg'
            resizeMode='cover'
        />
        <Text className="text-white test-sm font-bold mt-2" numberOfLines={1}>{title}</Text>

        <View className="flex-row justify-start items-center gap-x-1">
            <Image source={icons.star} className='size-4' />

            <Text className='text-white text-xs font-bold'>{rating}</Text>  
        </View>

        <View className='flex-row item-center justify-between'>
          <Text className='text-xs text-light-300 font-medium mt-1'>{premiered?.split('-')[0]}</Text>
          <Text className='text-xs font-medium text-light-300 uppercase'>
           Movie
          </Text>
        </View>
        </TouchableOpacity>
      </Link>    
  )
}

export default MovieCard