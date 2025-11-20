// import { View, Text, Image } from 'react-native'
// import React from 'react'
// import { icons } from '@/constants/icons'
// import { images } from '@/constants/images'

// const Profile = () => {
//   return (
//     <View className='bg-primary flex-1 px-10'>
//       <Image source={images.bg} className="absolute  z-0 " resizeMode='cover' />
//       <View className='flex justify-center item-center flex-1 flex-col gap-5'>
//          <Image source={icons.person} className='size-10' tintColor="3Fff" />
//          <Text className=''>Profile</Text>
//       </View>
//     </View>
//   )
// }

// export default Profile




import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, Pressable, ScrollView, Switch, Text, View } from "react-native";

export default function Profile() {
  const router = useRouter();

  // DEMO DATA — replace later with real user data
  const user = {
    id: "demo_001",
    name: "Saurav Thapliyal",
    email: "saurav@example.com",
    avatar: null, // or provide a URL
    favoritesCount: 25,
    watchlistCount: 10,
  };

  const [isDark, setIsDark] = useState(true);

  return (
    <View className="flex-1 bg-primary">
      {/* Full Screen Background */}
      <Image
        source={images.bg}
        className="absolute z-0"
        resizeMode="cover"
      />

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between mt-14">
          <View>
            <Text className="text-2xl text-white font-bold">Account</Text>
            <Text className="text-light-300 mt-1">{user.email}</Text>
          </View>

          <Text className="text-accent font-medium text-lg">Edit</Text>
        </View>

        {/* Profile Card */}
        <View className="mt-6 bg-card p-4 rounded-2xl flex-row items-center justify-center">
          <Image
            source={user.avatar ? { uri: user.avatar } : icons.person}
            className="w-20 h-20 rounded-full mr-4"
            resizeMode="cover"
          />

          <View className="flex-1">
            <Text className="text-white text-lg font-semibold">{user.name}</Text>
            <Text className="text-light-300 mt-1">{user.email}</Text>

            <View className="flex-row mt-4">
              <View className="mr-6">
                <Text className="text-white font-bold">{user.favoritesCount}</Text>
                <Text className="text-light-300 text-xs">Favorites</Text>
              </View>

              <View>
                <Text className="text-white font-bold">{user.watchlistCount}</Text>
                <Text className="text-light-300 text-xs">Watchlist</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Options */}
        <View className="mt-6 space-y-3">
          <Pressable className="flex-row items-center justify-between px-4 py-3 bg-card rounded-xl">
            <View className="flex-row items-center">
              <Image source={icons.save} className="size-5 mr-3" />
              <Text className="text-white">Manage Subscriptions</Text>
            </View>
            <Text className="text-light-300">{">"}</Text>
          </Pressable>

          <Pressable className="flex-row items-center justify-between px-4 py-3 bg-card rounded-xl">
            <View className="flex-row items-center">
              <Image source={icons.bell} className="size-5 mr-3" />
              <Text className="text-white">Notifications</Text>
            </View>
            <Text className="text-light-300">{">"}</Text>
          </Pressable>

          <Pressable className="flex-row items-center justify-between px-4 py-3 bg-card rounded-xl">
            <View className="flex-row items-center">
              <Image source={icons.help} className="size-5 mr-3" />
              <Text className="text-white">Help & Support</Text>
            </View>
            <Text className="text-light-300">{">"}</Text>
          </Pressable>

          <Pressable className="flex-row items-center justify-between px-4 py-3 bg-card rounded-xl">
            <View className="flex-row items-center">
              <Image source={icons.lock} className="size-5 mr-3" />
              <Text className="text-white">Privacy & Policy</Text>
            </View>
            <Text className="text-light-300">{">"}</Text>
          </Pressable>
        </View>

        {/* Preferences */}
        <View className="mt-6">
          <Text className="text-light-300 mb-3">Preferences</Text>

          <View className="flex-row items-center justify-between px-4 py-3 bg-card rounded-xl">
            <View className="flex-row items-center">
              <Image source={icons.theme} className="size-5 mr-3" />
              <Text className="text-white">Dark mode</Text>
            </View>
            <Switch value={isDark} onValueChange={() => setIsDark(!isDark)} />
          </View>
        </View>

        {/* Danger Zone */}
        <View className="mt-6">
          <Pressable
            onPress={() => Alert.alert("Sign out", "Demo mode: no real sign-out")}
            className="px-4 py-3 bg-red-600 rounded-xl items-center"
          >
            <Text className="text-white font-semibold">Sign Out</Text>
          </Pressable>

          <Pressable
            onPress={() => Alert.alert("Delete account", "Demo mode: cannot delete account")}
            className="mt-3 px-4 py-3 border border-red-600 rounded-xl items-center"
          >
            <Text className="text-red-600 font-medium">Delete Account</Text>
          </Pressable>
        </View>

        {/* Footer */}
        <View className="mt-8 items-center">
          <Text className="text-light-300 text-xs">App version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}
