import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Alert, ScrollView } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';

import TextField from '../../components/TextField';
import PrimaryButton from '../../components/PrimaryButton';
import { postSchema } from '../../utils/validation';
import { createPostThunk, updatePostThunk } from '../../store/postsSlice';

function normalizeAsset(res) {
  const asset = res?.assets?.[0];
  if (!asset?.uri) return '';
  return asset.uri;
}

export default function CreateEditPostScreen({ route, navigation }) {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { mine } = useSelector((s) => s.posts);

  const editingId = route.name === 'EditPost' ? route.params?.postId : null;
  const editingPost = editingId ? mine.find((p) => p.id === editingId) : null;

  const [img, setImg] = useState(editingPost?.image || '');

  const initialValues = useMemo(
    () => ({
      title: editingPost?.title || '',
      description: editingPost?.description || ''
    }),
    [editingPost]
  );

  const pickImage = async (type) => {
    const opts = { mediaType: 'photo', quality: 0.7 }; // URI-based storage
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
      <View style={styles.imageBox}>
        {img ? <Image source={{ uri: img }} style={styles.image} /> : <Text style={styles.imageHint}>Add an image</Text>}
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
        validationSchema={postSchema}
        onSubmit={async (values) => {
          if ((values.description || '').length > 100) {
            Alert.alert('Warning', 'Description must be within 100 characters');
            return;
          }

          if (editingPost) {
            const res = await dispatch(updatePostThunk({
              postId: editingPost.id,
              updates: { title: values.title, description: values.description, image: img }
            }));
            if (res.meta.requestStatus === 'fulfilled') navigation.goBack();
            return;
          }

          const payload = {
            userId: user.id,
            title: values.title,
            description: values.description,
            image: img,
            likeCount: 0,
            likesBy: [],
            createdAt: new Date().toISOString()
          };
          const res = await dispatch(createPostThunk(payload));
          if (res.meta.requestStatus === 'fulfilled') navigation.goBack();
        }}
      >
        {({ values, handleChange, handleBlur, handleSubmit, errors, touched }) => (
          <>
            <TextField
              label="Title"
              value={values.title}
              onChangeText={handleChange('title')}
              onBlur={handleBlur('title')}
              placeholder="Post title"
              error={errors.title}
              touched={touched.title}
            />

            <View style={{ marginBottom: 8 }}>
              <Text style={styles.label}>Description</Text>
              <View style={[styles.textareaWrap, (errors.description && touched.description) ? styles.inputErr : null]}>
                <TextInput
                  value={values.description}
                  onChangeText={handleChange('description')}
                  onBlur={handleBlur('description')}
                  placeholder="Max 100 characters"
                  placeholderTextColor="#9CA3AF"
                  multiline
                  style={styles.textarea}
                />
              </View>
              <Text style={[styles.counter, values.description.length > 100 && styles.counterWarn]}>
                {values.description.length}/100
              </Text>
              {values.description.length > 100 ? <Text style={styles.warn}>Warning: exceeded 100 characters</Text> : null}
              {errors.description && touched.description ? <Text style={styles.err}>{errors.description}</Text> : null}
            </View>

            <PrimaryButton title={editingPost ? 'Update Post' : 'Create Post'} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </ScrollView>
  );
}

import { TextInput } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  imageBox: {
    height: 180,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  image: { width: '100%', height: '100%' },
  imageHint: { color: '#6B7280', fontWeight: '700' },
  imageActions: { flexDirection: 'row', gap: 12, marginTop: 12, marginBottom: 16 },
  imageBtn: { flex: 1, height: 44, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  imageBtnTxt: { fontWeight: '800', color: '#111827' },
  label: { marginBottom: 6, color: '#111827', fontWeight: '700' },
  textareaWrap: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, backgroundColor: 'white' },
  textarea: { minHeight: 90, paddingHorizontal: 12, paddingVertical: 10, color: '#111827' },
  counter: { marginTop: 6, color: '#6B7280', fontWeight: '700', alignSelf: 'flex-end' },
  counterWarn: { color: '#EF4444' },
  warn: { marginTop: 4, color: '#EF4444', fontWeight: '700' },
  err: { marginTop: 6, color: '#EF4444', fontSize: 12 },
  inputErr: { borderColor: '#EF4444' }
});
