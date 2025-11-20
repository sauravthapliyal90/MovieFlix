import MovieCard from '@/components/MovieCard'
import SearchBar from '@/components/SearchBar'
import { images } from '@/constants/images'
import { fetchMovies } from '@/services/api1'
import { postFavoriteMovies, updateSearchCount } from '@/services/appwrite'
import useFetch from '@/services/useFetch'
import React, { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'

const search = () => {
  const [searchQuery, setSearchQuery] = useState(''); // Start with default query

  const {
    data: movies,
    loading,
    error,
    refetch,
    reset
  } = useFetch(() => fetchMovies({
    query: searchQuery
  }), false);

  // Trigger search when searchQuery changes (with debouncing)
  useEffect(() => {
    if (searchQuery.trim()) {
      const timer = setTimeout(async () => {
        await refetch();
      }, 500);
      return () => clearTimeout(timer);
    } else {
      reset();
    }
  }, [searchQuery]);

   
  const showList = useMemo(() => {
    return (Array.isArray(movies) ? movies : []).map((m: any) => ({
      id: m?.show?.id ?? null,
      image: m?.show?.image?.medium ?? m?.show?.image?.original ?? null,
      rating: m?.show?.rating?.average ?? 9.1,
      title: m?.show?.name ?? "",
      premiered: m?.show?.premiered ?? null,
    })).filter(s => s.id !== null);
  }, [movies]);

  // Separate effect to update search count when movies are fetched
  useEffect(() => {
    const updateCount = async () => {
      if (searchQuery.trim() && showList?.length > 0 && showList[0] && !loading) {
        await updateSearchCount(searchQuery, showList[0]);
        // await postFavoriteMovies(showList[0]);
      }
    };
    updateCount();
  }, [showList, loading]); // Run when showList changes and loading completes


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
          justifyContent: 'flex-start',
          gap: 16,
          marginVertical: 16
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            <View className='my-5 mt-20'>
              <SearchBar
                placeholder='Search movies...'
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>

            {loading && (
              <ActivityIndicator size="large" color="#0000ff" className="my-3" />
            )}

            {error && (
              <Text className='text-white text-center my-3'>
                Error: {error?.message}
              </Text>
            )}

            {!loading && !error && searchQuery.trim() && showList.length > 0 && (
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
                {searchQuery.trim() ? 'No movies found.' : 'Start typing to search for movies'}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  )
}

export default search
