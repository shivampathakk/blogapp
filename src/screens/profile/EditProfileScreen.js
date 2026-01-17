// import React, { useMemo, useState } from 'react';
// import { View, Text, StyleSheet, Image, Pressable, Alert, ScrollView } from 'react-native';
// import { Formik } from 'formik';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
// import { useDispatch, useSelector } from 'react-redux';

// import TextField from '../../components/TextField';
// import PrimaryButton from '../../components/PrimaryButton';
// import { profileSchema } from '../../utils/validation';
// import { updateProfileThunk } from '../../store/authSlice';

// function normalizeAsset(res) {
//   const asset = res?.assets?.[0];
//   if (!asset?.uri) return '';
//   return asset.uri;
// }

// export default function EditProfileScreen({ navigation }) {
//   const dispatch = useDispatch();
//   const { user } = useSelector((s) => s.auth);

//   const [img, setImg] = useState(user?.profileImage || '');

//   const initialValues = useMemo(
//     () => ({
//       name: user?.name || '',
//       email: user?.email || '',
//       address: user?.address || '',
//       password: ''
//     }),
//     [user]
//   );

//   const pickImage = async (type) => {
//     const opts = { mediaType: 'photo', quality: 0.7 };
//     const res = type === 'camera' ? await launchCamera(opts) : await launchImageLibrary(opts);
//     if (res?.didCancel) return;
//     if (res?.errorCode) {
//       Alert.alert('Image error', res.errorMessage || 'Failed to pick image');
//       return;
//     }
//     setImg(normalizeAsset(res));
//   };

//   return (
//     <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
//       <View style={styles.avatarWrap}>
//         {img ? (
//           <Image source={{ uri: img }} style={styles.avatar} />
//         ) : (
//           <View style={[styles.avatar, styles.avatarPlaceholder]}>
//             <Icon name="person" size={30} />
//           </View>
//         )}
//       </View>

//       <View style={styles.imageActions}>
//         <Pressable style={styles.imageBtn} onPress={() => pickImage('camera')}>
//           <Icon name="camera" size={18} />
//           <Text style={styles.imageBtnTxt}>Camera</Text>
//         </Pressable>
//         <Pressable style={styles.imageBtn} onPress={() => pickImage('gallery')}>
//           <Icon name="images" size={18} />
//           <Text style={styles.imageBtnTxt}>Gallery</Text>
//         </Pressable>
//       </View>

//       <Formik
//         enableReinitialize
//         initialValues={initialValues}
//         validationSchema={profileSchema}
//         onSubmit={async (values) => {
//           const updates = {
//             name: values.name,
//             address: values.address,
//             profileImage: img
//           };
//           // email not editable per requirement
//           if (values.password) updates.password = values.password;

//           const res = await dispatch(updateProfileThunk({ userId: user.id, updates }));
//           if (res.meta.requestStatus === 'fulfilled') {
//             Alert.alert('Updated', 'Profile updated successfully');
//             navigation.goBack();
//           }
//         }}
//       >
//         {({ values, handleChange, handleBlur, handleSubmit, errors, touched }) => (
//           <>
//             <TextField
//               label="Name"
//               value={values.name}
//               onChangeText={handleChange('name')}
//               onBlur={handleBlur('name')}
//               placeholder="Full name"
//               error={errors.name}
//               touched={touched.name}
//             />

//             <View style={{ marginBottom: 14 }}>
//               <Text style={styles.label}>Email (not editable)</Text>
//               <View style={styles.readonly}>
//                 <Text style={styles.readonlyTxt}>{values.email}</Text>
//               </View>
//             </View>

//             <View style={{ marginBottom: 14 }}>
//               <Text style={styles.label}>Address</Text>
//               <View style={[styles.textareaWrap, (errors.address && touched.address) ? styles.inputErr : null]}>
//                 <TextInput
//                   value={values.address}
//                   onChangeText={handleChange('address')}
//                   onBlur={handleBlur('address')}
//                   placeholder="Your address"
//                   placeholderTextColor="#9CA3AF"
//                   multiline
//                   style={styles.textarea}
//                 />
//               </View>
//               {errors.address && touched.address ? <Text style={styles.err}>{errors.address}</Text> : null}
//             </View>

//             <TextField
//               label="Change Password (optional)"
//               value={values.password}
//               onChangeText={handleChange('password')}
//               onBlur={handleBlur('password')}
//               placeholder="Min 6 characters"
//               secureTextEntry
//               showEyeToggle
//               error={errors.password}
//               touched={touched.password}
//             />

//             <PrimaryButton title="Save" onPress={handleSubmit} />
//           </>
//         )}
//       </Formik>
//     </ScrollView>
//   );
// }

// import { TextInput } from 'react-native';

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F9FAFB' },
//   avatarWrap: { alignItems: 'center', marginBottom: 12 },
//   avatar: { width: 96, height: 96, borderRadius: 28, backgroundColor: '#F3F4F6' },
//   avatarPlaceholder: { alignItems: 'center', justifyContent: 'center' },
//   imageActions: { flexDirection: 'row', gap: 12, marginBottom: 16 },
//   imageBtn: { flex: 1, height: 44, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
//   imageBtnTxt: { fontWeight: '800', color: '#111827' },
//   label: { marginBottom: 6, color: '#111827', fontWeight: '900' },
//   readonly: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 12, backgroundColor: '#F3F4F6', justifyContent: 'center' },
//   readonlyTxt: { color: '#111827', fontWeight: '800' },
//   textareaWrap: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, backgroundColor: 'white' },
//   textarea: { minHeight: 90, paddingHorizontal: 12, paddingVertical: 10, color: '#111827' },
//   err: { marginTop: 6, color: '#EF4444', fontSize: 12 },
//   inputErr: { borderColor: '#EF4444' }
// });



import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Alert, ScrollView } from 'react-native';
import { Formik } from 'formik';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useDispatch, useSelector } from 'react-redux';

import TextField from '../../components/TextField';
import PrimaryButton from '../../components/PrimaryButton';
import { profileSchema } from '../../utils/validation';
import { updateProfileThunk } from '../../store/authSlice';

function normalizeAsset(res) {
  const asset = res?.assets?.[0];
  if (!asset?.uri) return '';
  return asset.uri;
}

export default function EditProfileScreen({ navigation }) {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);

  const [img, setImg] = useState(user?.profileImage || '');

  const initialValues = useMemo(
    () => ({
      name: user?.name || '',
      email: user?.email || '',
      password: ''
    }),
    [user]
  );

  const pickImage = async (type) => {
    const opts = { mediaType: 'photo', quality: 0.7 };
    const res = type === 'camera' ? await launchCamera(opts) : await launchImageLibrary(opts);
    if (res?.didCancel) return;
    if (res?.errorCode) {
      Alert.alert('Image error', res.errorMessage || 'Failed to pick image');
      return;
    }
    setImg(normalizeAsset(res));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.avatarWrap}>
        {img ? (
          <Image source={{ uri: img }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Icon name="person" size={30} />
          </View>
        )}
      </View>

      <View style={styles.imageActions}>
        <Pressable style={styles.imageBtn} onPress={() => pickImage('camera')}>
          <Icon name="camera" size={18} />
          <Text style={styles.imageBtnTxt}>Camera</Text>
        </Pressable>
        <Pressable style={styles.imageBtn} onPress={() => pickImage('gallery')}>
          <Icon name="images" size={18} />
          <Text style={styles.imageBtnTxt}>Gallery</Text>
        </Pressable>
      </View>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={profileSchema}
        onSubmit={async (values) => {
          const updates = {
            name: values.name,
            profileImage: img
          };
          // email not editable per requirement
          if (values.password) updates.password = values.password;

          const res = await dispatch(updateProfileThunk({ userId: user.id, updates }));
          if (res.meta.requestStatus === 'fulfilled') {
            Alert.alert('Updated', 'Profile updated successfully');
            navigation.goBack();
          }
        }}
      >
        {({ values, handleChange, handleBlur, handleSubmit, errors, touched }) => (
          <>
            <TextField
              label="Name"
              value={values.name}
              onChangeText={handleChange('name')}
              onBlur={handleBlur('name')}
              placeholder="Full name"
              error={errors.name}
              touched={touched.name}
            />

            <View style={{ marginBottom: 14 }}>
              <Text style={styles.label}>Email (not editable)</Text>
              <View style={styles.readonly}>
                <Text style={styles.readonlyTxt}>{values.email}</Text>
              </View>
            </View>

            <TextField
              label="Change Password (optional)"
              value={values.password}
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              placeholder="Min 6 characters"
              secureTextEntry
              showEyeToggle
              error={errors.password}
              touched={touched.password}
            />

            <PrimaryButton title="Save" onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  avatarWrap: { alignItems: 'center', marginBottom: 12 },
  avatar: { width: 96, height: 96, borderRadius: 28, backgroundColor: '#F3F4F6' },
  avatarPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  imageActions: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  imageBtn: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8
  },
  imageBtnTxt: { fontWeight: '800', color: '#111827' },
  label: { marginBottom: 6, color: '#111827', fontWeight: '900' },
  readonly: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center'
  },
  readonlyTxt: { color: '#111827', fontWeight: '800' }
});
