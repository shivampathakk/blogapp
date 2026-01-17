// // import React from 'react';
// // import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
// // import Icon from 'react-native-vector-icons/Ionicons';
// // import { useDispatch, useSelector } from 'react-redux';

// // import PrimaryButton from '../../components/PrimaryButton';
// // import { logoutThunk } from '../../store/authSlice';

// // export default function ProfileScreen({ navigation }) {
// //   const dispatch = useDispatch();
// //   const { user } = useSelector((s) => s.auth);

// //   return (
// //     <View style={styles.container}>
// //       <View style={styles.card}>
// //         <View style={styles.row}>
// //           {user?.profileImage ? (
// //             <Image source={{ uri: user.profileImage }} style={styles.avatar} />
// //           ) : (
// //             <View style={[styles.avatar, styles.avatarPlaceholder]}>
// //               <Icon name="person" size={26} />
// //             </View>
// //           )}

// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.name}>{user?.name}</Text>
// //             <Text style={styles.meta}>{user?.email}</Text>
// //             <Text style={styles.meta}>{user?.phone}</Text>
// //           </View>

// //           <Pressable onPress={() => navigation.navigate('EditProfile')} style={styles.editBtn}>
// //             <Icon name="create-outline" size={20} />
// //           </Pressable>
// //         </View>

// //         <View style={styles.sep} />

// //         <Text style={styles.label}>Address</Text>
// //         <Text style={styles.addr}>{user?.address || '—'}</Text>

// //         <PrimaryButton
// //           title="Logout"
// //           style={{ marginTop: 18, backgroundColor: '#EF4444' }}
// //           onPress={() => dispatch(logoutThunk())}
// //         />
// //       </View>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
// //   card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
// //   row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
// //   avatar: { width: 54, height: 54, borderRadius: 18, backgroundColor: '#F3F4F6' },
// //   avatarPlaceholder: { alignItems: 'center', justifyContent: 'center' },
// //   name: { fontSize: 18, fontWeight: '900', color: '#111827' },
// //   meta: { color: '#6B7280', marginTop: 2 },
// //   editBtn: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
// //   sep: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 14 },
// //   label: { fontWeight: '900', color: '#111827' },
// //   addr: { marginTop: 6, color: '#374151' }
// // });




// import React, { useState } from 'react';
// import { View, Text, StyleSheet, Image, Pressable, Modal } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { useDispatch, useSelector } from 'react-redux';

// import PrimaryButton from '../../components/PrimaryButton';
// import { logoutThunk } from '../../store/authSlice';

// export default function ProfileScreen({ navigation }) {
//   const dispatch = useDispatch();
//   const { user } = useSelector((s) => s.auth);

//   const [logoutVisible, setLogoutVisible] = useState(false);

//   const handleConfirmLogout = async () => {
//     setLogoutVisible(false);
//     dispatch(logoutThunk());
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.card}>
//         <View style={styles.row}>
//           {user?.profileImage ? (
//             <Image source={{ uri: user.profileImage }} style={styles.avatar} />
//           ) : (
//             <View style={[styles.avatar, styles.avatarPlaceholder]}>
//               <Icon name="person" size={26} />
//             </View>
//           )}

//           <View style={{ flex: 1 }}>
//             <Text style={styles.name}>{user?.name}</Text>
//             <Text style={styles.meta}>{user?.email}</Text>
//             <Text style={styles.meta}>{user?.phone}</Text>
//           </View>

//           <Pressable onPress={() => navigation.navigate('EditProfile')} style={styles.editBtn}>
//             <Icon name="create-outline" size={20} />
//           </Pressable>
//         </View>

//         <View style={styles.sep} />

//         <Text style={styles.label}>Address</Text>
//         <Text style={styles.addr}>{user?.address || '—'}</Text>

//         <PrimaryButton
//           title="Logout"
//           style={{ marginTop: 18, backgroundColor: '#EF4444' }}
//           onPress={() => setLogoutVisible(true)}
//         />
//       </View>

//       {/* ✅ Custom Logout Confirm Modal */}
//       <Modal visible={logoutVisible} transparent animationType="fade" onRequestClose={() => setLogoutVisible(false)}>
//         <Pressable style={styles.backdrop} onPress={() => setLogoutVisible(false)}>
//           <Pressable style={styles.modal} onPress={() => {}}>
//             <View style={styles.modalHeader}>
//               <View style={styles.iconWrap}>
//                 <Icon name="log-out-outline" size={22} color="#EF4444" />
//               </View>
//               <Text style={styles.modalTitle}>Logout?</Text>
//             </View>

//             <Text style={styles.modalText}>Are you sure you want to logout?</Text>

//             <View style={styles.modalActions}>
//               <Pressable style={[styles.btn, styles.btnCancel]} onPress={() => setLogoutVisible(false)}>
//                 <Text style={styles.btnCancelTxt}>Cancel</Text>
//               </Pressable>

//               <Pressable style={[styles.btn, styles.btnDanger]} onPress={handleConfirmLogout}>
//                 <Text style={styles.btnDangerTxt}>Logout</Text>
//               </Pressable>
//             </View>
//           </Pressable>
//         </Pressable>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
//   card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
//   row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
//   avatar: { width: 54, height: 54, borderRadius: 18, backgroundColor: '#F3F4F6' },
//   avatarPlaceholder: { alignItems: 'center', justifyContent: 'center' },
//   name: { fontSize: 18, fontWeight: '900', color: '#111827' },
//   meta: { color: '#6B7280', marginTop: 2 },
//   editBtn: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
//   sep: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 14 },
//   label: { fontWeight: '900', color: '#111827' },
//   addr: { marginTop: 6, color: '#374151' },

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



import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';

import PrimaryButton from '../../components/PrimaryButton';
import { logoutThunk } from '../../store/authSlice';

export default function ProfileScreen({ navigation }) {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);

  const [logoutVisible, setLogoutVisible] = useState(false);

  const handleConfirmLogout = async () => {
    setLogoutVisible(false);
    dispatch(logoutThunk());
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.row}>
          {user?.profileImage ? (
            <Image source={{ uri: user.profileImage }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Icon name="person" size={26} />
            </View>
          )}

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user?.name}</Text>
            <Text style={styles.meta}>{user?.email}</Text>
            <Text style={styles.meta}>{user?.phone}</Text>
          </View>

          <Pressable onPress={() => navigation.navigate('EditProfile')} style={styles.editBtn}>
            <Icon name="create-outline" size={20} />
          </Pressable>
        </View>

        <PrimaryButton
          title="Logout"
          style={{ marginTop: 18, backgroundColor: '#EF4444' }}
          onPress={() => setLogoutVisible(true)}
        />
      </View>

      {/* ✅ Custom Logout Confirm Modal */}
      <Modal visible={logoutVisible} transparent animationType="fade" onRequestClose={() => setLogoutVisible(false)}>
        <Pressable style={styles.backdrop} onPress={() => setLogoutVisible(false)}>
          <Pressable style={styles.modal} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <View style={styles.iconWrap}>
                <Icon name="log-out-outline" size={22} color="#EF4444" />
              </View>
              <Text style={styles.modalTitle}>Logout?</Text>
            </View>

            <Text style={styles.modalText}>Are you sure you want to logout?</Text>

            <View style={styles.modalActions}>
              <Pressable style={[styles.btn, styles.btnCancel]} onPress={() => setLogoutVisible(false)}>
                <Text style={styles.btnCancelTxt}>Cancel</Text>
              </Pressable>

              <Pressable style={[styles.btn, styles.btnDanger]} onPress={handleConfirmLogout}>
                <Text style={styles.btnDangerTxt}>Logout</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
  card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 54, height: 54, borderRadius: 18, backgroundColor: '#F3F4F6' },
  avatarPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 18, fontWeight: '900', color: '#111827' },
  meta: { color: '#6B7280', marginTop: 2 },
  editBtn: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },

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
