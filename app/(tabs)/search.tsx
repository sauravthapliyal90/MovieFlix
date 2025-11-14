import MovieCard from '@/components/MovieCard'
import SearchBar from '@/components/SearchBar'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import fetchMoviesDetails from '@/services/api1'
import useFetch from '@/services/useFetch'
import React, { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'

const search = () => {

  const [searchQuery, setSearchQuery] = useState(''); // Start with default query
  console.log("Search Query:", searchQuery);
  
  const {
    data: movies,
    loading,
    error,
    refetch,
    reset
  } = useFetch(() => fetchMoviesDetails({
     query: searchQuery
     }), false); // Changed to true to fetch on mount

  // Trigger search when searchQuery changes (with debouncing)
  useEffect(() => {
    console.log("Search Query changed:", searchQuery, searchQuery.trim());
    if (searchQuery.trim()) {
      const timer = setTimeout(() => {
        refetch();
      }, 500); // Wait 500ms after user stops typing

      return () => clearTimeout(timer);
    }else{
      reset();
    }
  }, [searchQuery]);

  console.log("Fetched movies data:", movies, loading, error);
  
  const showList = useMemo(() => {
      return (Array.isArray(movies) ? movies : []).map((m: any) => ({
        id: m?.show?.id ?? null,
        image: m?.show?.image?.medium ?? m?.show?.image?.original ?? null,
        rating: m?.show?.rating?.average ?? 9.1,
        title: m?.show?.name ?? "",
        premiered: m?.show?.premiered ?? null,
      })).filter(s => s.id !== null);
    }, [movies]);

  
  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg} className="flex-1 absolute w-full z-0" resizeMode='cover' />

      <FlatList
        data={showList}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => String(item.id)}
        className='px-5'
        numColumns={3}
        columnWrapperStyle={{ 
          justifyContent: 'center',
          gap: 16, 
          marginVertical: 16
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <>
           {/* <View className="w-full items-center mt-20 flex-row justify-center ">
               <Image source={icons.logo} className="w-12 h-10" />
            </View> */}
            <View className='my-5 mt-20'>
               <SearchBar 
               placeholder='Search movies...'
               value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
               />
            </View>

            { loading && ( 
              <ActivityIndicator size="large" color="#0000ff" className="my-3" />
            )}
            { error && (
              <Text className='text-white text-center my-3'>Error: {error?.message}</Text>)
            }

            { !loading && !error && searchQuery.trim() && Array.isArray(movies) && movies.length > 0 && (
              <Text className='text-xl text-white font-bold'>
                Search Result for{' '}
                <Text className='text-accent'>{searchQuery}</Text>
              </Text>
              
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className='mt-20 px-5'>
              <Text className='text-center text-gray-500'>
              { searchQuery.trim() ? 'No movies found.' : 'Start typing to search for movies' }
              </Text>
            </View>
          ) : null
        }
        />
    </View>
  )
}

export default search