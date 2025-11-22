import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ApiObject } from '../types';
import { COLORS } from '../constants/Config';

interface ObjectCardProps {
  item: ApiObject;
  onPress: () => void;
}

export default function ObjectCard({ item, onPress }: ObjectCardProps) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text numberOfLines={2} style={styles.desc}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageContainer: { height: 180, backgroundColor: COLORS.border, position: 'relative' },
  image: { width: '100%', height: '100%' },
  badge: {
    position: 'absolute', bottom: 8, right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6
  },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: '600' },
  content: { padding: 16 },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  desc: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 20 },
});