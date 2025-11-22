import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { Trash2, ArrowLeft } from 'lucide-react-native';
import { useObjects } from '../../context/ObjectContext';
import { COLORS } from '../../constants/Config';

export default function DetailScreen() {
  // On récupère l'ID depuis l'URL (ex: /detail/123)
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { objects, deleteObject } = useObjects();

  const item = objects.find((o) => o._id === id);

  if (!item) {
    return (
      <View style={styles.center}>
        <Text style={{ color: COLORS.textSecondary }}>Objet introuvable</Text>
      </View>
    );
  }

  const handleDelete = async () => {
    Alert.alert(
      "Supprimer",
      "Voulez-vous vraiment supprimer cet objet ?",
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Supprimer", 
          style: "destructive",
          onPress: async () => {
            try {
              await deleteObject(id);
              router.back();
            } catch (e) {
              Alert.alert("Erreur", "Échec de la suppression");
            }
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
      
      {/* Bouton Retour Custom par dessus l'image */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <ArrowLeft color="#FFF" size={24} />
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.handle} />
        <Text style={styles.title}>{item.title}</Text>
        
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>
            Ajouté le {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        
        <ScrollView style={styles.scrollDesc}>
          <Text style={styles.desc}>{item.description}</Text>
        </ScrollView>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Trash2 color={COLORS.danger} size={20} />
          <Text style={styles.deleteText}>Supprimer l'objet</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  image: { width: '100%', height: '50%', opacity: 0.9 },
  backButton: {
    position: 'absolute', top: 50, left: 20, zIndex: 10,
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center'
  },
  content: { 
    flex: 1, marginTop: -30, backgroundColor: COLORS.white, 
    borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24,
    paddingBottom: 40
  },
  handle: { 
    width: 40, height: 4, backgroundColor: COLORS.border, 
    alignSelf: 'center', marginBottom: 20, borderRadius: 2 
  },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginBottom: 8 },
  dateBadge: { 
    alignSelf: 'flex-start', backgroundColor: '#F1F5F9', 
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 20 
  },
  dateText: { fontSize: 12, color: COLORS.textSecondary, fontWeight: '600' },
  scrollDesc: { flex: 1, marginBottom: 20 },
  desc: { fontSize: 16, color: '#334155', lineHeight: 26 },
  deleteBtn: { 
    flexDirection: 'row', backgroundColor: '#FEF2F2', 
    padding: 16, borderRadius: 16, justifyContent: 'center', alignItems: 'center', gap: 10 
  },
  deleteText: { color: COLORS.danger, fontWeight: '700', fontSize: 16 }
});