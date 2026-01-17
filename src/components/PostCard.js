import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function PostCard({ post, onPress, onLike, canLike, isLiked }) {
  const snippet = (post.description || '').slice(0, 55);
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {post.image ? <Image source={{ uri: post.image }} style={styles.img} /> : <View style={styles.imgPlaceholder} />}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>{post.title}</Text>
        <Text style={styles.desc} numberOfLines={2}>{snippet}{post.description?.length > 55 ? '…' : ''}</Text>
        <View style={styles.row}>
          <Pressable
            onPress={onLike}
            disabled={!canLike}
            style={[styles.likeBtn, !canLike && { opacity: 0.5 }]}
          >
            <Icon name={isLiked ? 'heart' : 'heart-outline'} size={18} />
            <Text style={styles.likeTxt}>{post.likeCount || 0}</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },
  img: { width: '100%', height: 170, backgroundColor: '#F3F4F6' },
  imgPlaceholder: { width: '100%', height: 170, backgroundColor: '#F3F4F6' },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: '800', color: '#111827' },
  desc: { marginTop: 6, color: '#374151', lineHeight: 18 },
  row: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  likeBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, backgroundColor: '#F3F4F6' },
  likeTxt: { fontWeight: '700', color: '#111827' }
});
