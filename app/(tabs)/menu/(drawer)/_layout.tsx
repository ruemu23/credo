import { Drawer } from 'expo-router/drawer';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons'; 

export default function MenuDrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerTitleAlign: 'center',
        headerLeft: () => <DrawerToggleButton />, // hamburger
      }}
    >
      <Drawer.Screen name="alpha" options={{ title: 'Alpha',
             drawerIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'grid' : 'grid-outline'} size={size} color={color} />
          ),
       }} />
      <Drawer.Screen name="beta"  options={{ title: 'Beta',
  drawerIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'game-controller' : 'game-controller-outline'}
              size={size}
              color={color}
            />
          ),

       }} />
    </Drawer>
  );
}
