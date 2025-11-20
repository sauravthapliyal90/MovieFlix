import FavoriteCard from '@/components/FavoriteCard'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { getAllFavoriteMovies, deleteFavoriteMovies } from '@/services/appwrite'
import useFetch from '@/services/useFetch'
import React from 'react'
import { FlatList, Image, ScrollView, Text, View, Alert } from 'react-native'

const saved = () => {

  const {
    data: movie,
    loading,
    error,
    refetch
  } = useFetch(() => getAllFavoriteMovies())

  const handleDelete = async (movieId: number) => {
    try {
      // Show confirmation alert
      Alert.alert(
        'Delete from Watchlist',
        'Are you sure you want to remove this from your watchlist?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              await deleteFavoriteMovies(movieId);
              // Refresh the list after deletion
              refetch();
            },
          },
        ]
      );
    } catch (error) {
      console.error('Error deleting movie:', error);
      Alert.alert('Error', 'Failed to delete movie from watchlist');
    }
  };

  return (
    <View className='bg-primary flex-1 px-5'>
      <Image source={images.bg} className="absolute z-0" resizeMode='cover' />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={icons.logo} className='w-12 h-10 mb-5 mt-20 mx-auto'/>
        <Text className='text-2xl text-white mx-auto font-semibold mt-1'>
          Your Watchlist
        </Text>

        <FlatList
          data={movie}
          renderItem={({ item }) =>
            <FavoriteCard
              id={item.movie_id}
              image={item.poster_url}
              title={item.title}
              rating={item.rating ?? 0}
              premiered={item.premiered ?? null}
              onDelete={handleDelete}
            />
          }
          keyExtractor={(item) => String(item.movie_id)}
          numColumns={1}
          className="mt-6 pb-32"
          scrollEnabled={false}
        />
      </ScrollView>
    </View>
  )
}

export default saved