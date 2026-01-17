import React, { useEffect, useMemo, useState } from 'react';
import { View, TextInput, StyleSheet, FlatList, Pressable, Text, RefreshControl } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';

import PostCard from '../../components/PostCard';
import FilterModal from '../../components/FilterModal';
import { fetchAllPostsThunk, toggleLikeThunk } from '../../store/postsSlice';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const { all, loading } = useSelector((s) => s.posts);
  const { user } = useSelector((s) => s.auth);

  const [q, setQ] = useState('');
  const [sort, setSort] = useState('AZ');
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchAllPostsThunk());
  }, [dispatch]);

  const filtered = useMemo(() => {
    let list = [...(all || [])];
    if (q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter((p) => (p.title || '').toLowerCase().includes(needle));
    }
    list.sort((a, b) => {
      const ta = (a.title || '').toLowerCase();
      const tb = (b.title || '').toLowerCase();
      return sort === 'AZ' ? ta.localeCompare(tb) : tb.localeCompare(ta);
    });
    return list;
  }, [all, q, sort]);

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <Icon name="search" size={18} color="#6B7280" />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search by title"
          placeholderTextColor="#9CA3AF"
          style={styles.search}
        />
        <Pressable onPress={() => setFilterOpen(true)} style={styles.filterBtn}>
          <Icon name="filter" size={18} />
        </Pressable>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => dispatch(fetchAllPostsThunk())} />}
        renderItem={({ item }) => {
          const canLike = item.userId !== user?.id;
          const isLiked = Array.isArray(item.likesBy) && item.likesBy.includes(user?.id);
          return (
            <PostCard
              post={item}
              canLike={canLike}
              isLiked={isLiked}
              onPress={() => navigation.navigate('PostDetail', { postId: item.id })}
              onLike={() => dispatch(toggleLikeThunk({ post: item, userId: user.id }))}
            />
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>No posts found.</Text>}
      />

      <FilterModal
        visible={filterOpen}
        onClose={() => setFilterOpen(false)}
        sortValue={sort}
        setSortValue={setSort}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  searchRow: {
    margin: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12
  },
  search: { flex: 1, height: 44, color: '#111827' },
  filterBtn: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F3F4F6' },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 30 }
});
