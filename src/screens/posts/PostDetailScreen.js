// // import React, { useEffect, useLayoutEffect } from 'react';
// // import { View, Text, StyleSheet, Image, Pressable, Alert, ScrollView } from 'react-native';
// // import Icon from 'react-native-vector-icons/Ionicons';
// // import { useDispatch, useSelector } from 'react-redux';

// // import { deletePostThunk, getPostThunk } from '../../store/postsSlice';

// // export default function PostDetailScreen({ route, navigation }) {
// //   const { postId } = route.params;
// //   const dispatch = useDispatch();
// //   const { selected } = useSelector((s) => s.posts);
// //   const { user } = useSelector((s) => s.auth);

// //   useEffect(() => {
// //     dispatch(getPostThunk(postId));
// //   }, [dispatch, postId]);

// //   const isMine = selected?.userId === user?.id;

// //   useLayoutEffect(() => {
// //     if (!isMine) return;
// //     navigation.setOptions({
// //       headerRight: () => (
// //         <View style={{ flexDirection: 'row', gap: 12 }}>
// //           <Pressable onPress={() => navigation.navigate('EditPost', { postId: selected.id })}>
// //             <Icon name="create-outline" size={22} />
// //           </Pressable>
// //           <Pressable
// //             onPress={() => {
// //               Alert.alert('Delete post', 'Are you sure?', [
// //                 { text: 'Cancel', style: 'cancel' },
// //                 {
// //                   text: 'Delete',
// //                   style: 'destructive',
// //                   onPress: async () => {
// //                     const res = await dispatch(deletePostThunk(selected.id));
// //                     if (res.meta.requestStatus === 'fulfilled') navigation.goBack();
// //                   }
// //                 }
// //               ]);
// //             }}
// //           >
// //             <Icon name="trash-outline" size={22} />
// //           </Pressable>
// //         </View>
// //       )
// //     });
// //   }, [isMine, navigation, dispatch, selected?.id]);

// //   if (!selected) return <View style={styles.container} />;

// //   return (
// //     <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
// //       {selected.image ? <Image source={{ uri: selected.image }} style={styles.img} /> : <View style={styles.imgPlaceholder} />}
// //       <Text style={styles.title}>{selected.title}</Text>
// //       <Text style={styles.desc}>{selected.description}</Text>
// //       <View style={styles.metaRow}>
// //         <Text style={styles.meta}>Likes: {selected.likeCount || 0}</Text>
// //       </View>
// //     </ScrollView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#F9FAFB' },
// //   img: { width: '100%', height: 220, borderRadius: 16, backgroundColor: '#F3F4F6' },
// //   imgPlaceholder: { width: '100%', height: 220, borderRadius: 16, backgroundColor: '#F3F4F6' },
// //   title: { marginTop: 14, fontSize: 22, fontWeight: '900', color: '#111827' },
// //   desc: { marginTop: 10, color: '#374151', lineHeight: 20, fontSize: 15 },
// //   metaRow: { marginTop: 16, flexDirection: 'row' },
// //   meta: { color: '#6B7280', fontWeight: '800' }
// // });




// import React, { useEffect, useLayoutEffect, useState } from 'react';
// import { View, Text, StyleSheet, Image, Pressable, Modal, ScrollView } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { useDispatch, useSelector } from 'react-redux';

// import { deletePostThunk, getPostThunk } from '../../store/postsSlice';

// export default function PostDetailScreen({ route, navigation }) {
//   const { postId } = route.params;
//   const dispatch = useDispatch();
//   const { selected } = useSelector((s) => s.posts);
//   const { user } = useSelector((s) => s.auth);

//   const [deleteVisible, setDeleteVisible] = useState(false);

//   useEffect(() => {
//     dispatch(getPostThunk(postId));
//   }, [dispatch, postId]);

//   const isMine = selected?.userId === user?.id;

//   const handleConfirmDelete = async () => {
//     setDeleteVisible(false);
//     if (!selected?.id) return;
//     const res = await dispatch(deletePostThunk(selected.id));
//     if (res.meta.requestStatus === 'fulfilled') navigation.goBack();
//   };

//   useLayoutEffect(() => {
//     if (!isMine) return;
//     navigation.setOptions({
//       headerRight: () => (
//         <View style={{ flexDirection: 'row', gap: 12 }}>
//           <Pressable onPress={() => navigation.navigate('EditPost', { postId: selected.id })}>
//             <Icon name="create-outline" size={22} />
//           </Pressable>

//           <Pressable onPress={() => setDeleteVisible(true)}>
//             <Icon name="trash-outline" size={22} />
//           </Pressable>
//         </View>
//       )
//     });
//   }, [isMine, navigation, selected?.id]);

//   if (!selected) return <View style={styles.container} />;

//   return (
//     <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
//       <ScrollView contentContainerStyle={{ padding: 16 }}>
//         {/* ✅ Detail Card */}
//         <View style={styles.card}>
//           {/* Image */}
//           {selected.image ? (
//             <Image source={{ uri: selected.image }} style={styles.img} />
//           ) : (
//             <View style={styles.imgPlaceholder}>
//               <Icon name="image-outline" size={34} color="#9CA3AF" />
//               <Text style={styles.placeholderTxt}>No Image</Text>
//             </View>
//           )}

//           {/* Title */}
//           <View style={styles.titleRow}>
//             <Icon name="document-text-outline" size={20} color="#111827" />
//             <Text style={styles.title}>{selected.title}</Text>
//           </View>

//           {/* Description */}
//           <View style={styles.descRow}>
//             <Icon name="reader-outline" size={20} color="#111827" />
//             <Text style={styles.desc}>{selected.description}</Text>
//           </View>

//           {/* Likes only (✅ no userId, no date) */}
//           <View style={styles.metaCard}>
//             <View style={styles.metaItem}>
//               <Icon name="heart-outline" size={18} color="#111827" />
//               <Text style={styles.metaText}>{selected.likeCount || 0} Likes</Text>
//             </View>
//           </View>
//         </View>
//       </ScrollView>

//       {/* ✅ Custom Delete Confirm Modal */}
//       <Modal visible={deleteVisible} transparent animationType="fade" onRequestClose={() => setDeleteVisible(false)}>
//         <Pressable style={styles.backdrop} onPress={() => setDeleteVisible(false)}>
//           <Pressable style={styles.modal} onPress={() => {}}>
//             <View style={styles.modalHeader}>
//               <View style={styles.iconWrap}>
//                 <Icon name="trash-outline" size={22} color="#EF4444" />
//               </View>
//               <Text style={styles.modalTitle}>Delete post?</Text>
//             </View>

//             <Text style={styles.modalText}>
//               This action can’t be undone. Are you sure you want to delete this post?
//             </Text>

//             <View style={styles.modalActions}>
//               <Pressable style={[styles.btn, styles.btnCancel]} onPress={() => setDeleteVisible(false)}>
//                 <Text style={styles.btnCancelTxt}>Cancel</Text>
//               </Pressable>

//               <Pressable style={[styles.btn, styles.btnDanger]} onPress={handleConfirmDelete}>
//                 <Text style={styles.btnDangerTxt}>Delete</Text>
//               </Pressable>
//             </View>
//           </Pressable>
//         </Pressable>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   // Card
//   card: {
//     backgroundColor: 'white',
//     borderRadius: 18,
//     padding: 14,
//     borderWidth: 1,
//     borderColor: '#E5E7EB'
//   },

//   // Image
//   img: { width: '100%', height: 230, borderRadius: 16, backgroundColor: '#F3F4F6' },
//   imgPlaceholder: {
//     width: '100%',
//     height: 230,
//     borderRadius: 16,
//     backgroundColor: '#F3F4F6',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 6
//   },
//   placeholderTxt: { color: '#6B7280', fontWeight: '800' },

//   // Title / Desc rows
//   titleRow: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
//   title: { flex: 1, fontSize: 20, fontWeight: '900', color: '#111827' },

//   descRow: { marginTop: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
//   desc: { flex: 1, color: '#374151', lineHeight: 20, fontSize: 15 },

//   // Meta block
//   metaCard: {
//     marginTop: 14,
//     padding: 12,
//     borderRadius: 14,
//     backgroundColor: '#F9FAFB',
//     borderWidth: 1,
//     borderColor: '#E5E7EB'
//   },
//   metaItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
//   metaText: { color: '#111827', fontWeight: '800' },

//   // modal
//   backdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20
//   },
//   modal: {
//     width: '100%',
//     backgroundColor: 'white',
//     borderRadius: 16,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: '#E5E7EB'
//   },
//   modalHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
//   iconWrap: {
//     width: 36,
//     height: 36,
//     borderRadius: 12,
//     backgroundColor: '#FEE2E2',
//     alignItems: 'center',
//     justifyContent: 'center'
//   },
//   modalTitle: { fontSize: 18, fontWeight: '900', color: '#111827' },
//   modalText: { marginTop: 10, color: '#374151' },
//   modalActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
//   btn: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
//   btnCancel: { backgroundColor: '#F3F4F6' },
//   btnCancelTxt: { color: '#111827', fontWeight: '900' },
//   btnDanger: { backgroundColor: '#EF4444' },
//   btnDangerTxt: { color: 'white', fontWeight: '900' }
// });





import React, { useEffect, useLayoutEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Modal, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';

import { deletePostThunk, getPostThunk } from '../../store/postsSlice';

export default function PostDetailScreen({ route, navigation }) {
  const { postId } = route.params;
  const dispatch = useDispatch();
  const { selected } = useSelector((s) => s.posts);
  const { user } = useSelector((s) => s.auth);

  const [deleteVisible, setDeleteVisible] = useState(false);

  useEffect(() => {
    dispatch(getPostThunk(postId));
  }, [dispatch, postId]);

  const isMine = !!selected && selected?.userId === user?.id;

  const handleConfirmDelete = async () => {
    // ✅ Safety: never delete if not owner
    if (!isMine) {
      setDeleteVisible(false);
      return;
    }

    setDeleteVisible(false);
    if (!selected?.id) return;

    const res = await dispatch(deletePostThunk(selected.id));
    if (res.meta.requestStatus === 'fulfilled') navigation.goBack();
  };

  // ✅ Fix: Always set headerRight, and remove it when not owner
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        if (!isMine) return null;

        return (
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Pressable onPress={() => navigation.navigate('EditPost', { postId: selected.id })}>
              <Icon name="create-outline" size={22} />
            </Pressable>

            <Pressable onPress={() => setDeleteVisible(true)}>
              <Icon name="trash-outline" size={22} />
            </Pressable>
          </View>
        );
      }
    });
  }, [navigation, isMine, selected?.id]);

  if (!selected) return <View style={{ flex: 1, backgroundColor: '#F9FAFB' }} />;

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* ✅ Detail Card */}
        <View style={styles.card}>
          {/* Image */}
          {selected.image ? (
            <Image source={{ uri: selected.image }} style={styles.img} />
          ) : (
            <View style={styles.imgPlaceholder}>
              <Icon name="image-outline" size={34} color="#9CA3AF" />
              <Text style={styles.placeholderTxt}>No Image</Text>
            </View>
          )}

          {/* Title */}
          <View style={styles.titleRow}>
            <Icon name="document-text-outline" size={20} color="#111827" />
            <Text style={styles.title}>{selected.title}</Text>
          </View>

          {/* Description */}
          <View style={styles.descRow}>
            <Icon name="reader-outline" size={20} color="#111827" />
            <Text style={styles.desc}>{selected.description}</Text>
          </View>

          {/* Likes only */}
          <View style={styles.metaCard}>
            <View style={styles.metaItem}>
              <Icon name="heart-outline" size={18} color="#111827" />
              <Text style={styles.metaText}>{selected.likeCount || 0} Likes</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* ✅ Custom Delete Confirm Modal */}
      <Modal
        visible={deleteVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setDeleteVisible(false)}>
          <Pressable style={styles.modal} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <View style={styles.iconWrap}>
                <Icon name="trash-outline" size={22} color="#EF4444" />
              </View>
              <Text style={styles.modalTitle}>Delete post?</Text>
            </View>

            <Text style={styles.modalText}>
              This action can’t be undone. Are you sure you want to delete this post?
            </Text>

            <View style={styles.modalActions}>
              <Pressable style={[styles.btn, styles.btnCancel]} onPress={() => setDeleteVisible(false)}>
                <Text style={styles.btnCancelTxt}>Cancel</Text>
              </Pressable>

              <Pressable style={[styles.btn, styles.btnDanger]} onPress={handleConfirmDelete}>
                <Text style={styles.btnDangerTxt}>Delete</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // Card
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },

  // Image
  img: { width: '100%', height: 230, borderRadius: 16, backgroundColor: '#F3F4F6' },
  imgPlaceholder: {
    width: '100%',
    height: 230,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6
  },
  placeholderTxt: { color: '#6B7280', fontWeight: '800' },

  // Title / Desc rows
  titleRow: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flex: 1, fontSize: 20, fontWeight: '900', color: '#111827' },

  descRow: { marginTop: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  desc: { flex: 1, color: '#374151', lineHeight: 20, fontSize: 15 },

  // Meta block
  metaCard: {
    marginTop: 14,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  metaText: { color: '#111827', fontWeight: '800' },

  // modal
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  modal: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },
  modalHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center'
  },
  modalTitle: { fontSize: 18, fontWeight: '900', color: '#111827' },
  modalText: { marginTop: 10, color: '#374151' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btn: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnCancel: { backgroundColor: '#F3F4F6' },
  btnCancelTxt: { color: '#111827', fontWeight: '900' },
  btnDanger: { backgroundColor: '#EF4444' },
  btnDangerTxt: { color: 'white', fontWeight: '900' }
});
