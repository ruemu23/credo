import { Drawer } from 'expo-router/drawer';
import {
  DrawerToggleButton,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { Image, View, Text, StyleSheet } from 'react-native';

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{ flex: 1, paddingTop: 0 }} // makes the area stretch so footer can sit at bottom
    >
      {/* Top content (header + auto items) */}
      <View style={styles.top}>
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/120?img=15' }}
            style={styles.avatar}
          />
        <Text style={styles.name}>O. O. Brown</Text>
        <Text style={styles.email}>ruemu@jetwaveinnovation.com</Text>
        </View>

        {/* Auto-generated list from your <Drawer.Screen /> defs */}
        <DrawerItemList {...props} />
      </View>

      {/* Footer pinned at the very bottom */}
      <View style={styles.footerContainer}>
        <Text style={styles.footer}>Version 1.0.0</Text>
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerLeft: () => <DrawerToggleButton />,
        headerTitleAlign: 'center',
        drawerStyle: { backgroundColor: 'red' },
        drawerActiveTintColor: 'blue',
        drawerInactiveTintColor: 'yellow',
        drawerActiveBackgroundColor: 'rgba(255,255,255,0.12)',
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="home"
        options={{
          title: 'Menu Home',
          drawerIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'grid' : 'grid-outline'} size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: 'Profile',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="accessibility" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  top: { flex: 1 }, // takes remaining height so the footer can sit at the bottom
  header: {
    paddingTop: 44,
    paddingBottom: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  avatar: {
    width: 64, height: 64, borderRadius: 32, marginBottom: 10,
    borderWidth: 2, borderColor: '#fff',
  },
  name: { color: '#fff', fontSize: 18, fontWeight: '700' },
  email: { color: '#fff', opacity: 0.85, fontSize: 12 },

  footerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.25)',
  },
  footer: { textAlign: 'center', color: '#fff', opacity: 0.85 },
});
