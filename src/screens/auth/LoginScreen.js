// import React, { useMemo, useState } from 'react';
// import { View, Text, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
// import { Formik } from 'formik';
// import { useDispatch, useSelector } from 'react-redux';

// import TextField from '../../components/TextField';
// import PrimaryButton from '../../components/PrimaryButton';
// import { loginSchema } from '../../utils/validation';
// import { loginThunk } from '../../store/authSlice';

// export default function LoginScreen({ navigation }) {
//   const dispatch = useDispatch();
//   const { loading, error } = useSelector((s) => s.auth);
//   const [localError, setLocalError] = useState(null);

//   const initialValues = useMemo(() => ({ email: '', password: '' }), []);

//   return (
//     <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
//       <View style={styles.card}>
//         <Text style={styles.h1}>Welcome back</Text>
//         <Text style={styles.sub}>Login to continue</Text>

//         <Formik
//           initialValues={initialValues}
//           validationSchema={loginSchema}
//           onSubmit={async (values) => {
//             setLocalError(null);
//             const res = await dispatch(loginThunk(values));
//             if (res.meta.requestStatus === 'rejected') setLocalError(res.payload || 'Login failed');
//           }}
//         >
//           {({ values, handleChange, handleBlur, handleSubmit, errors, touched }) => (
//             <>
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

//               {!!(localError || error) && <Text style={styles.err}>{localError || error}</Text>}

//               <PrimaryButton title="Login" onPress={handleSubmit} loading={loading} />

//               <Pressable onPress={() => navigation.navigate('Signup')} style={{ marginTop: 14 }}>
//                 <Text style={styles.link}>Don’t have an account? Sign up</Text>
//               </Pressable>
//             </>
//           )}
//         </Formik>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16, justifyContent: 'center' },
//   card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
//   h1: { fontSize: 22, fontWeight: '900', color: '#111827' },
//   sub: { marginTop: 4, marginBottom: 16, color: '#6B7280' },
//   link: { textAlign: 'center', color: '#111827', fontWeight: '800' },
//   err: { marginBottom: 10, color: '#EF4444', fontWeight: '700' }
// });




import React, { useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';

import TextField from '../../components/TextField';
import PrimaryButton from '../../components/PrimaryButton';
import { loginSchema } from '../../utils/validation';
import { loginThunk } from '../../store/authSlice';

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);

  const [localError, setLocalError] = useState(null);
  const formikRef = useRef(null);

  const initialValues = useMemo(() => ({ email: '', password: '' }), []);

  // ✅ When screen comes into focus (app restart OR back from Signup), clear errors + reset form
  useFocusEffect(
    React.useCallback(() => {
      setLocalError(null);

      // reset Formik values + touched + errors
      formikRef.current?.resetForm({ values: initialValues });

      return () => {};
    }, [initialValues])
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.h1}>Welcome back</Text>
        <Text style={styles.sub}>Login to continue</Text>

        <Formik
          innerRef={formikRef}
          initialValues={initialValues}
          validationSchema={loginSchema}
          validateOnChange={true}
          validateOnBlur={true}
          validateOnMount={false}
          onSubmit={async (values) => {
            setLocalError(null);
            const res = await dispatch(loginThunk(values));
            if (res.meta.requestStatus === 'rejected') setLocalError(res.payload || 'Login failed');
          }}
        >
          {({ values, handleChange, handleBlur, handleSubmit, errors, touched }) => (
            <>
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

              {!!(localError || error) && <Text style={styles.err}>{localError || error}</Text>}

              <PrimaryButton title="Login" onPress={handleSubmit} loading={loading} />

              <Pressable onPress={() => navigation.navigate('Signup')} style={{ marginTop: 14 }}>
                <Text style={styles.link}>Don’t have an account? Sign up</Text>
              </Pressable>
            </>
          )}
        </Formik>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16, justifyContent: 'center' },
  card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  h1: { fontSize: 22, fontWeight: '900', color: '#111827' },
  sub: { marginTop: 4, marginBottom: 16, color: '#6B7280' },
  link: { textAlign: 'center', color: '#111827', fontWeight: '800' },
  err: { marginBottom: 10, color: '#EF4444', fontWeight: '700' }
});
