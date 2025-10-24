// import { View, Text } from 'react-native';
// export default function Profile() {
//   return <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}><Text>Profile</Text></View>;
// }

// import React, { useLayoutEffect } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { useNavigation } from 'expo-router';
// import { DrawerToggleButton } from '@react-navigation/drawer';
// import { Ionicons } from '@expo/vector-icons';

// export default function Profile() {
//   const navigation = useNavigation();

//   useLayoutEffect(() => {
//     navigation.setOptions({
//       headerStyle: { backgroundColor: '#111827' }, // darker bg
//       headerTintColor: '#fff',
//       headerTitle: 'My Winning Profile',
//       headerTitleAlign: 'center',
//       headerShadowVisible: false,
//       headerLeft: () => <DrawerToggleButton tintColor="#fff" />,
//       headerRight: () => (
//         <Ionicons name="create-outline" size={22} color="#fff" style={{ marginRight: 12 }} />
//       ),
//     });
//   }, [navigation]);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Profile</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
//   title: { fontSize: 22, fontWeight: '700' },
// });

import React, { useLayoutEffect, useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, Platform } from 'react-native';
import { useNavigation } from 'expo-router';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

export default function Profile() {
  const navigation = useNavigation();

  // small header-right component with edit + dropdown
  const HeaderRight = () => {
    const [open, setOpen] = useState(false);
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Pressable hitSlop={8} onPress={() => {/* edit action */}}>
          <Ionicons name="create-outline" size={22} color="#fff" style={{ marginRight: 12 }} />
        </Pressable>

        <Pressable hitSlop={8} onPress={() => setOpen(true)}>
          <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
        </Pressable>

        {/* Dropdown */}
        <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)}>
          <Pressable style={styles.menuOverlay} onPress={() => setOpen(false)}>
            <View style={styles.menu}>
              <Pressable style={styles.menuItem} onPress={() => { setOpen(false); /* view profile */ }}>
                <Ionicons name="person-outline" size={18} color="#fff" />
                <Text style={styles.menuItemText}>View profile</Text>
              </Pressable>
              <Pressable style={styles.menuItem} onPress={() => { setOpen(false); /* settings */ }}>
                <Ionicons name="settings-outline" size={18} color="#fff" />
                <Text style={styles.menuItemText}>Settings</Text>
              </Pressable>
              <View style={styles.separator} />
              <Pressable style={styles.menuItem} onPress={() => { setOpen(false); /* sign out */ }}>
                <Ionicons name="log-out-outline" size={18} color="#ef4444" />
                <Text style={[styles.menuItemText, { color: '#ef4444' }]}>Sign out</Text>
              </Pressable>
            </View>
          </Pressable>
        </Modal>
      </View>
    );
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { backgroundColor: '#111827' },   // bg color
      headerTintColor: '#fff',                        // title & icons color
      headerTitle: 'My Winning Profile',
      headerTitleAlign: 'center',
      headerShadowVisible: false,
      headerLeft: () => <DrawerToggleButton tintColor="#fff" />,
      headerRight: () => <HeaderRight />,             // ⬅️ added
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700' },

  // dropdown
  menuOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    alignItems: 'flex-end',
    paddingTop: Platform.OS === 'android' ? 56 : 88,
    paddingRight: 8,
  },
  menu: {
    backgroundColor: '#1f2937',
    borderRadius: 12,
    minWidth: 180,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 10 },
  menuItemText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  separator: { height: 1, backgroundColor: 'rgba(255,255,255,0.12)', marginVertical: 4 },
});
