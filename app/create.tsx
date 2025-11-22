// screens/CreateScreen.tsx
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Image as ImageIcon } from 'lucide-react-native';
import React, { useState } from 'react';
import { 
  ActivityIndicator, 
  Alert, 
  Image, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View 
} from 'react-native';
import { COLORS } from '../constants/Config';
import { useObjects } from '../context/ObjectContext';

export default function CreateScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createObject } = useObjects();
  const router = useRouter();

  const pickImage = async () => {
    // Demander les permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission refusée', 'Nous avons besoin d\'accéder à vos photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleSubmit = async () => {
    // Validation
    if (!title.trim()) {
      Alert.alert('Titre requis', 'Veuillez entrer un titre.');
      return;
    }
    
    if (!image) {
      Alert.alert('Image requise', 'Veuillez choisir une image.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('description', description.trim());

      // ✅ Approche simple - Ne PAS modifier l'URI
      const filename = image.uri.split('/').pop() || `photo_${Date.now()}.jpg`;
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image';

      console.log('📸 Image info:', {
        uri: image.uri,
        filename,
        type,
      });

      // ✅ URI brute, non modifiée
      formData.append('image', {
        uri: image.uri,
        name: filename,
        type: type,
      } as any);

      // Envoyer au serveur
      await createObject(formData);
      
      // Succès
      Alert.alert('Succès ✅', 'Objet créé avec succès !', [
        { text: 'OK', onPress: () => router.back() }
      ]);
      
      // Réinitialiser le formulaire
      setTitle('');
      setDescription('');
      setImage(null);
      
    } catch (error: any) {
      console.error('❌ Erreur complète:', error);
      const message = error.message || 'Impossible de créer l\'objet';
      Alert.alert('Erreur ❌', message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.form}>
        {/* Sélecteur d'image */}
        <TouchableOpacity 
          style={styles.imagePicker} 
          onPress={pickImage}
          activeOpacity={0.7}
        >
          {image ? (
            <Image source={{ uri: image.uri }} style={styles.pickedImage} />
          ) : (
            <View style={styles.placeholder}>
              <ImageIcon color={COLORS.primary} size={48} />
              <Text style={styles.placeholderText}>Appuyez pour ajouter une photo</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Champ Titre */}
        <Text style={styles.label}>Titre *</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Ex: Nintendo Switch" 
          value={title}
          onChangeText={setTitle}
          editable={!isSubmitting}
          placeholderTextColor={COLORS.textSecondary}
        />

        {/* Champ Description */}
        <Text style={styles.label}>Description</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="Description (optionnel)" 
          multiline 
          numberOfLines={4}
          value={description}
          onChangeText={setDescription}
          textAlignVertical="top"
          editable={!isSubmitting}
          placeholderTextColor={COLORS.textSecondary}
        />

        {/* Bouton de soumission */}
        <TouchableOpacity 
          style={[styles.btn, isSubmitting && styles.btnDisabled]} 
          onPress={handleSubmit}
          disabled={isSubmitting}
          activeOpacity={0.8}
        >
          {isSubmitting ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.btnText}>Créer l'objet</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  form: { 
    padding: 20,
  },
  imagePicker: {
    height: 220, 
    backgroundColor: COLORS.white, 
    borderRadius: 16,
    marginBottom: 24, 
    overflow: 'hidden', 
    borderWidth: 2,
    borderColor: COLORS.border, 
    borderStyle: 'dashed',
    justifyContent: 'center', 
    alignItems: 'center',
  },
  pickedImage: { 
    width: '100%', 
    height: '100%',
    resizeMode: 'cover',
  },
  placeholder: { 
    alignItems: 'center',
    padding: 20,
  },
  placeholderText: { 
    marginTop: 12, 
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  label: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: COLORS.text, 
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.white, 
    borderWidth: 1, 
    borderColor: COLORS.border,
    borderRadius: 12, 
    padding: 16, 
    fontSize: 16, 
    marginBottom: 20,
    color: COLORS.text,
  },
  textArea: { 
    height: 120,
    paddingTop: 16,
  },
  btn: { 
    backgroundColor: COLORS.primary, 
    borderRadius: 12, 
    padding: 18, 
    alignItems: 'center',
    marginTop: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  btnDisabled: { 
    opacity: 0.6,
  },
  btnText: { 
    color: COLORS.white, 
    fontWeight: '700', 
    fontSize: 17,
  },
});