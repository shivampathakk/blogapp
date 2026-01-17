import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';

import PostCard from '../../components/PostCard';
import { fetchMyPostsThunk } from '../../store/postsSlice';

export default function MyPostsScreen({ navigation }) {
  const dispatch = useDispatch();
  const { mine } = useSelector((s) => s.posts);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => {
    if (user?.id) dispatch(fetchMyPostsThunk(user.id));
  }, [dispatch, user?.id]);

  return (
    <View style={styles.container}>
      <FlatList
        data={mine}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, paddingBottom: 90 }}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            canLike={false}
            isLiked={false}
            onPress={() => navigation.navigate('PostDetail', { postId: item.id })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>You haven’t created any posts yet.</Text>}
      />

      <Pressable style={styles.fab} onPress={() => navigation.navigate('CreatePost')}>
        <Icon name="add" size={26} color="white" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 30 },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4
  }
});
