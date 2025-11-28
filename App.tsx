import "./global.css"
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "./pages/MainPage";
import CartScreen from "./pages/ShoppingCart";
import DetailScreen from "./pages/ProductDetail";
import ProfileScreen from "./pages/UserProfile";
// import DetailScreen from "./screens/DetailScreen";
// import CartScreen from "./screens/CartScreen";
// import ProfileScreen from "./screens/ProfileScreen";

 
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Tab.Navigator 
        screenOptions={{
            tabBarActiveTintColor: '#3b82f6',
            tabBarInactiveTintColor: '#9ca3af',
            tabBarStyle:{
              backgroundColor:'#fff',
              borderTopWidth: 1 ,
              borderTopColor: '#e5e7eb'
            },
          }}>
            <Tab.Screen name="Home" options={{ title: ' Home',headerShown:false,tabBarIcon:({ color,size}) => (
              <span style={{fontSize:size ,color}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-home">
  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
  <polyline points="9 22 9 12 15 12 15 22"></polyline>
</svg></span>
            )}}>
          {() => (
        <Stack.Navigator
          screenOptions={{
            headerStyle: { 
              backgroundColor: '#3b82f6' ,
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}>
          <Stack.Screen name="Home" component={HomeScreen}/>
          <Stack.Screen name="Detail" component={DetailScreen}/>
        </Stack.Navigator>
      )}
        </Tab.Screen>
        <Tab.Screen name="Cart" component={CartScreen} options={{ title: ' Cart',headerTitle:'Cart',tabBarIcon:({ color,size}) => (
              <span style={{fontSize:size ,color}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-shopping-bag">
  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
  <line x1="3" y1="6" x2="21" y2="6"></line>
  <path d="M16 10a4 4 0 0 1-8 0"></path>
</svg></span>
            ),
            tabBarBadge:3
            }}/>

            <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile',headerTitle:'Profile',tabBarIcon:({ color,size}) => (
              <span style={{fontSize:size ,color}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user">
  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
  <circle cx="12" cy="7" r="4"></circle>
</svg></span>
            ),
            tabBarBadge:3
            }}/>
        </Tab.Navigator>
        </NavigationContainer>  
  );
}