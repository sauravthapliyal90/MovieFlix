import { icons } from '@/constants/icons'
import { Ionicons } from '@expo/vector-icons'
import { Link } from 'expo-router'
import React, { useState } from 'react'
import { Animated, Image, Pressable, Text, View } from 'react-native'

interface FavoriteCardProps extends TVMazeShow {
  onDelete?: (id: number) => void;
}

const FavoriteCard = ({ id, image, title, rating, premiered, onDelete }: FavoriteCardProps) => {
  const [slideAnim] = useState(new Animated.Value(0));
  const [isExpanded, setIsExpanded] = useState(false);

  let imageUrl: string | null = null;

  if (typeof image === "string") {
    imageUrl = image;
  } else if (image && typeof image === "object") {
    imageUrl = image.medium ?? image.original ?? null;
  }

  const posterSource =
    imageUrl && typeof imageUrl === "string"
      ? { uri: imageUrl }
      : icons.star;

  const toggleExpand = () => {
    const toValue = isExpanded ? 0 : -80; // Slide left by 80px to reveal delete button
    
    Animated.spring(slideAnim, {
      toValue,
      useNativeDriver: true,
      tension: 100,
      friction: 10,
    }).start();
    
    setIsExpanded(!isExpanded);
  };

  const hanadleDelete = () => {
    // Slide back first, then delete
    Animated.timing(slideAnim, {
      toValue: -400, // Slide further left (off screen)
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      if (onDelete) {
        onDelete(id);
      }
    });
  };

  return (
    <View className="relative my-2 overflow-hidden">
      {/* Delete Button Background (revealed when sliding) */}
      <View className="absolute right-0 top-0 bottom-0 w-20 bg-red-500 justify-center items-center rounded-r-lg">
        <Pressable 
          onPress={handleDelete}
          className="w-full h-full justify-center items-center"
        >
          <Ionicons name="trash-outline" size={24} color="white" />
        </Pressable>
      </View>

      {/* Main Card Content (animated) */}
      <Animated.View
        style={{
          transform: [{ translateX: slideAnim }],
        }}
      >
        <View className="flex-row gap-4 bg-primary">
          <Link href={`/movies/${id}`} asChild>
            <Pressable className="flex-row gap-4 flex-1">
              <Image 
                source={posterSource}
                className='w-20 h-32 rounded-lg'
                resizeMode='cover'
              />
              <View className="flex-1">
                <Text className="text-white text-md font-bold" numberOfLines={2}>
                  {title}
                </Text>

                <View className="flex-row justify-start items-center gap-x-1 mt-2">
                  <Image source={icons.star} className='size-4' />
                  <Text className='text-white text-xs font-bold'>
                    {rating} / 10
                  </Text>  
                </View>

                <View className='flex-row item-center gap-3 mt-1'>
                  <Text className='text-xs text-light-300 font-medium'>
                    {premiered?.split('-')[0]}
                  </Text>
                  <Text className='text-xs font-medium text-light-300 uppercase'>
                    Movie
                  </Text>
                </View>
              </View>
            </Pressable>
          </Link>

          {/* Three Dot Menu Button */}
          <Pressable 
            onPress={toggleExpand}
            className='justify-center px-2'
          >
            <Ionicons 
              name='ellipsis-vertical-outline' 
              size={24} 
              color="white"
            />
          </Pressable>
        </View>
      </Animated.View>
    </View>
  )
}

export default FavoriteCard;