import React from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Wifi } from 'lucide-react-native';
import { useObjects } from '../context/ObjectContext';
import ObjectCard from '../components/ObjectCard';
import { COLORS } from '../constants/Config';

export default function ListScreen() {
  const { objects, notification, loading } = useObjects();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Notification Socket */}
      {notification && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{notification}</Text>
        </View>
      )}

      <FlatList
        data={objects}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ObjectCard 
            item={item} 
            onPress={() => router.push(`/detail/${item._id}`)} 
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          !loading ? <Text style={styles.empty}>Aucun objet trouvé.</Text> : <ActivityIndicator />
        }
      />

      <TouchableOpacity style={styles.fab} onPress={() => router.push('/create')}>
        <Plus color="#FFF" size={32} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, paddingBottom: 100 },
  fab: {
    position: 'absolute', bottom: 24, right: 24,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
    elevation: 5, shadowColor: '#000', shadowOffset: {width:0, height:4}, shadowOpacity:0.3, shadowRadius:4
  },
  toast: {
    position: 'absolute', top: 16, left: 16, right: 16,
    backgroundColor: '#2563EB', padding: 12, borderRadius: 8, zIndex: 100, elevation: 10
  },
  toastText: { color: '#FFF', textAlign: 'center', fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 50, color: COLORS.textSecondary }
});