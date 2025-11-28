import { StyleSheet, Text, View, ScrollView, Image } from 'react-native'
import React from 'react'

const ProfileScreen = () => {
  return (
    
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">

        
        <Text className="text-4xl font-extrabold text-gray-900 mb-2">Profile</Text>
        <Text className="text-lg text-gray-500 mb-8">Your account information overview</Text>

        
        <View className="bg-gray-50 rounded-2xl p-6 shadow-md border border-gray-100 items-center">

          
          <View className="mb-4">
              <Image
                source={{
                  uri: "https://scontent.fbkk31-1.fna.fbcdn.net/v/t39.30808-6/285980308_1184428608783730_4738480177665102306_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEo0WTY9mgyg3f-76iLvyUGlnaOAABCIziWdo4AAEIjOJ9o3rpm6VhgwOzVaRZnuM-y3L-oZdYR0tpzm6maqyJd&_nc_ohc=jW_EOKdSAOMQ7kNvwHaHDsL&_nc_oc=AdnDuj0ovLNnQEh5Ai8M4EJQ73jOhawBbtYok_sCLfELwdIhdVRgS6_JOqmRWWFE11IQ6GObAwYY9n5UcooXpiLf&_nc_zt=23&_nc_ht=scontent.fbkk31-1.fna&_nc_gid=BevYGDtAClXHBw9AzFe4Gw&oh=00_Afhoyab4qqKu4MoGKCPW1jAHDZs7_ISZ9IyO0U5oF6xETg&oe=692E447D",
                }}
                
                className="w-28 h-28 rounded-full border-4 border-white shadow-md"
              />
          </View>

          <Text className="text-2xl font-bold text-gray-800 mb-6">Kunakon Kunlaksa</Text>

          
          <View className="w-full">

            
            <View className="py-3 border-b border-gray-200">
              <Text className="text-sm font-medium text-gray-500">Email</Text>
              <Text className="text-lg font-semibold text-gray-800 mt-1">
                heromawin11@gmail.com
              </Text>
            </View>

            
            <View className="py-3 border-b border-gray-200">
              <Text className="text-sm font-medium text-gray-500">Phone Number</Text>
              <Text className="text-lg font-semibold text-gray-800 mt-1">
                092-XXX-XXXX
              </Text>
            </View>

            
            <View className="py-3 border-b border-gray-200">
              <Text className="text-sm font-medium text-gray-500">Address</Text>
              <Text className="text-lg font-semibold text-gray-800 mt-1">
                111/2 หมู่ 2 ต.บางช้าง อ.สามพราน จ.นครปฐม 73110
              </Text>
            </View>
            
            
            <View className="flex-row justify-between pt-3">
              
              
              <View className="w-[48%] pr-2">
                <Text className="text-sm font-medium text-gray-500">Gender</Text>
                <Text className="text-lg font-semibold text-gray-800 mt-1">
                  Male
                </Text>
              </View>

              
              <View className="w-[48%] pl-2">
                <Text className="text-sm font-medium text-gray-500">Birthday</Text>
                <Text className="text-lg font-semibold text-gray-800 mt-1">
                  16 January 2002
                </Text>
              </View>
            </View>
            

          </View>
          
          
        </View>
        
        
      </View>
    </ScrollView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({})