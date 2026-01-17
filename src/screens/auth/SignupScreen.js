// import React, { useMemo, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Pressable,
//   KeyboardAvoidingView,
//   Platform,
//   Modal
// } from 'react-native';
// import { Formik } from 'formik';
// import { useDispatch, useSelector } from 'react-redux';

// import TextField from '../../components/TextField';
// import PrimaryButton from '../../components/PrimaryButton';
// import { signupSchema } from '../../utils/validation';
// import { signupThunk } from '../../store/authSlice';

// export default function SignupScreen({ navigation }) {
//   const dispatch = useDispatch();
//   const { loading } = useSelector((s) => s.auth);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(false);

//   const initialValues = useMemo(
//     () => ({ name: '', email: '', phone: '', password: '', confirmPassword: '' }),
//     []
//   );

//   return (
//     <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
//       <View style={styles.card}>
//         <Text style={styles.h1}>Create account</Text>
//         <Text style={styles.sub}>Sign up to start posting</Text>

//         <Formik
//           initialValues={initialValues}
//           validationSchema={signupSchema}
//           onSubmit={async (values) => {
//             setError(null);
//             const payload = {
//               name: values.name,
//               email: values.email.trim(),
//               phone: values.phone,
//               password: values.password,
//               profileImage: '',
//               address: ''
//             };
//             const res = await dispatch(signupThunk(payload));
//             if (res.meta.requestStatus === 'rejected') {
//               setError(res.payload || 'Signup failed');
//               return;
//             }
//             setSuccess(true);
//           }}
//         >
//           {({ values, handleChange, handleBlur, handleSubmit, errors, touched }) => (
//             <>
//               <TextField
//                 label="Name"
//                 value={values.name}
//                 onChangeText={handleChange('name')}
//                 onBlur={handleBlur('name')}
//                 placeholder="Full name"
//                 error={errors.name}
//                 touched={touched.name}
//               />
//               <TextField
//                 label="Email"
//                 value={values.email}
//                 onChangeText={handleChange('email')}
//                 onBlur={handleBlur('email')}
//                 placeholder="you@example.com"
//                 keyboardType="email-address"
//                 error={errors.email}
//                 touched={touched.email}
//               />
//               <TextField
//                 label="Phone"
//                 value={values.phone}
//                 onChangeText={handleChange('phone')}
//                 onBlur={handleBlur('phone')}
//                 placeholder="10-digit phone"
//                 keyboardType="number-pad"
//                 error={errors.phone}
//                 touched={touched.phone}
//               />
//               <TextField
//                 label="Password"
//                 value={values.password}
//                 onChangeText={handleChange('password')}
//                 onBlur={handleBlur('password')}
//                 placeholder="••••••"
//                 secureTextEntry
//                 showEyeToggle
//                 error={errors.password}
//                 touched={touched.password}
//               />
//               <TextField
//                 label="Confirm Password"
//                 value={values.confirmPassword}
//                 onChangeText={handleChange('confirmPassword')}
//                 onBlur={handleBlur('confirmPassword')}
//                 placeholder="••••••"
//                 secureTextEntry
//                 showEyeToggle
//                 error={errors.confirmPassword}
//                 touched={touched.confirmPassword}
//               />

//               {!!error && <Text style={styles.err}>{error}</Text>}

//               <PrimaryButton title="Sign up" onPress={handleSubmit} loading={loading} />

//               <Pressable onPress={() => navigation.goBack()} style={{ marginTop: 14 }}>
//                 <Text style={styles.link}>Already have an account? Login</Text>
//               </Pressable>
//             </>
//           )}
//         </Formik>
//       </View>

//       <Modal visible={success} transparent animationType="fade">
//         <View style={styles.backdrop}>
//           <View style={styles.modal}>
//             <Text style={styles.modalTitle}>Success</Text>
//             <Text style={styles.modalText}>Your account has been created.</Text>
//             <Pressable
//               style={styles.modalBtn}
//               onPress={() => {
//                 setSuccess(false);
//                 navigation.replace('Login');
//               }}
//             >
//               <Text style={styles.modalBtnTxt}>Go to Login</Text>
//             </Pressable>
//           </View>
//         </View>
//       </Modal>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16, justifyContent: 'center' },
//   card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
//   h1: { fontSize: 22, fontWeight: '900', color: '#111827' },
//   sub: { marginTop: 4, marginBottom: 16, color: '#6B7280' },
//   link: { textAlign: 'center', color: '#111827', fontWeight: '800' },
//   err: { marginBottom: 10, color: '#EF4444', fontWeight: '700' },
//   backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center', padding: 20 },
//   modal: { width: '100%', backgroundColor: 'white', borderRadius: 16, padding: 16 },
//   modalTitle: { fontSize: 18, fontWeight: '900', color: '#111827' },
//   modalText: { marginTop: 8, color: '#374151' },
//   modalBtn: { marginTop: 14, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#111827' },
//   modalBtnTxt: { color: 'white', fontWeight: '900' }
// });




// ✅ src/screens/Auth/SignupScreen.js  (FULL UPDATED)
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Modal
} from 'react-native';
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';

import TextField from '../../components/TextField';
import PrimaryButton from '../../components/PrimaryButton';
import { signupSchema } from '../../utils/validation';
import { signupThunk } from '../../store/authSlice';

export default function SignupScreen({ navigation }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((s) => s.auth);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const initialValues = useMemo(
    () => ({ name: '', email: '', phone: '', password: '', confirmPassword: '' }),
    []
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.h1}>Create account</Text>
        <Text style={styles.sub}>Sign up to start posting</Text>

        <Formik
          initialValues={initialValues}
          validationSchema={signupSchema}
          validateOnChange={true}
          validateOnBlur={true}
          validateOnMount={false}
          onSubmit={async (values) => {
            setError(null);
            const payload = {
              name: values.name,
              email: values.email.trim(),
              phone: values.phone,
              password: values.password,
              profileImage: '',
              address: ''
            };

            const res = await dispatch(signupThunk(payload));
            if (res.meta.requestStatus === 'rejected') {
              setError(res.payload || 'Signup failed');
              return;
            }
            setSuccess(true);
          }}
        >
          {({ values, handleChange, handleBlur, handleSubmit, errors, touched, setFieldValue }) => {
            const handlePhoneChange = (text) => {
              // ✅ remove non-digits + stop at 10 digits (no extra typing)
              const digitsOnly = (text || '').replace(/[^0-9]/g, '');
              const limited = digitsOnly.slice(0, 10);
              setFieldValue('phone', limited);
            };

            return (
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

                <TextField
                  label="Email"
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  error={errors.email}
                  touched={touched.email}
                />

                <TextField
                  label="Phone"
                  value={values.phone}
                  onChangeText={handlePhoneChange}
                  onBlur={handleBlur('phone')}
                  placeholder="10-digit phone"
                  keyboardType="number-pad"
                  maxLength={10} // extra safety
                  error={errors.phone}
                  touched={touched.phone}
                />

                <TextField
                  label="Password"
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  placeholder="••••••"
                  secureTextEntry
                  showEyeToggle
                  error={errors.password}
                  touched={touched.password}
                />

                <TextField
                  label="Confirm Password"
                  value={values.confirmPassword}
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  placeholder="••••••"
                  secureTextEntry
                  showEyeToggle
                  error={errors.confirmPassword}
                  touched={touched.confirmPassword}
                />

                {!!error && <Text style={styles.err}>{error}</Text>}

                <PrimaryButton title="Sign up" onPress={handleSubmit} loading={loading} />

                <Pressable onPress={() => navigation.goBack()} style={{ marginTop: 14 }}>
                  <Text style={styles.link}>Already have an account? Login</Text>
                </Pressable>
              </>
            );
          }}
        </Formik>
      </View>

      <Modal visible={success} transparent animationType="fade">
        <View style={styles.backdrop}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Success</Text>
            <Text style={styles.modalText}>Your account has been created.</Text>
            <Pressable
              style={styles.modalBtn}
              onPress={() => {
                setSuccess(false);
                navigation.replace('Login');
              }}
            >
              <Text style={styles.modalBtnTxt}>Go to Login</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16, justifyContent: 'center' },
  card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  h1: { fontSize: 22, fontWeight: '900', color: '#111827' },
  sub: { marginTop: 4, marginBottom: 16, color: '#6B7280' },
  link: { textAlign: 'center', color: '#111827', fontWeight: '800' },
  err: { marginBottom: 10, color: '#EF4444', fontWeight: '700' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  modal: { width: '100%', backgroundColor: 'white', borderRadius: 16, padding: 16 },
  modalTitle: { fontSize: 18, fontWeight: '900', color: '#111827' },
  modalText: { marginTop: 8, color: '#374151' },
  modalBtn: { marginTop: 14, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#111827' },
  modalBtnTxt: { color: 'white', fontWeight: '900' }
});
