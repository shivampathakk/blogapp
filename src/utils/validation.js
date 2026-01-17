// // import * as Yup from 'yup';

// // // Per requirement: email should have TLD of 2-3 letters after last dot.
// // export const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,3}$/;

// // export function nonSpaceLength(str) {
// //   return (str || '').replace(/\s/g, '').length;
// // }

// // export const signupSchema = Yup.object().shape({
// //   name: Yup.string()
// //     .required('Name is required')
// //     .test('no-leading-space', 'Name cannot start with space', (v) => (v ? v[0] !== ' ' : false))
// //     .test('min-10-nospace', 'Name must be at least 10 characters (excluding spaces)', (v) => nonSpaceLength(v) >= 10),
// //   email: Yup.string()
// //     .required('Email is required')
// //     .matches(emailRegex, 'Enter a valid email (TLD 2-3 letters)')
// //     .trim(),
// //   phone: Yup.string()
// //     .required('Phone is required')
// //     .matches(/^\d{10}$/, 'Phone must be 10 digits'),
// //   password: Yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
// //   confirmPassword: Yup.string()
// //     .required('Confirm password is required')
// //     .oneOf([Yup.ref('password')], 'Passwords must match')
// // });

// // export const loginSchema = Yup.object().shape({
// //   email: Yup.string().required('Email is required').matches(emailRegex, 'Enter a valid email (TLD 2-3 letters)').trim(),
// //   password: Yup.string().required('Password is required')
// // });

// // export const postSchema = Yup.object().shape({
// //   title: Yup.string()
// //     .required('Title is required')
// //     .test('no-leading-space', 'Title cannot start with space', (v) => (v ? v[0] !== ' ' : false)),
// //   description: Yup.string()
// //     .required('Description is required')
// //     .max(100, 'Description must be max 100 characters')
// //     .test('no-leading-space', 'Description cannot start with space', (v) => (v ? v[0] !== ' ' : false))
// // });

// // export const profileSchema = Yup.object().shape({
// //   name: Yup.string()
// //     .required('Name is required')
// //     .test('no-leading-space', 'Name cannot start with space', (v) => (v ? v[0] !== ' ' : false))
// //     .test('min-10-nospace', 'Name must be at least 10 characters (excluding spaces)', (v) => nonSpaceLength(v) >= 10),
// //   address: Yup.string()
// //     .nullable()
// //     .test('no-leading-space', 'Address cannot start with space', (v) => (!v ? true : v[0] !== ' ')),
// //   // Optional password change
// //   password: Yup.string().nullable().test('min-if-provided', 'Password must be at least 6 characters', (v) => {
// //     if (!v) return true;
// //     return v.length >= 6;
// //   })
// // });


// import * as Yup from 'yup';

// // Per requirement: email should have TLD of 2-3 letters after last dot.
// export const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,3}$/;

// export function nonSpaceLength(str) {
//   return (str || '').replace(/\s/g, '').length;
// }

// // ✅ Smart password rule:
// // - min 6
// // - must have at least 1 letter
// // - must have at least 1 number
// // - show specific error message based on what's missing
// function validatePasswordSmart(value) {
//   const v = value || '';
//   const hasLetter = /[A-Za-z]/.test(v);
//   const hasNumber = /\d/.test(v);

//   if (!hasLetter && hasNumber) return 'Password must contain at least one letter';
//   if (hasLetter && !hasNumber) return 'Password must contain at least one number';
//   if (!hasLetter && !hasNumber) return 'Password must contain letters and numbers';
//   return true;
// }

// export const signupSchema = Yup.object().shape({
//   name: Yup.string()
//     .required('Name is required')
//     .test('no-leading-space', 'Name cannot start with space', (v) => (v ? v[0] !== ' ' : false))
//     .test('min-10-nospace', 'Name must be at least 10 characters (excluding spaces)', (v) => nonSpaceLength(v) >= 10),

//   email: Yup.string()
//     .required('Email is required')
//     .matches(emailRegex, 'Enter a valid email (TLD 2-3 letters)')
//     .trim(),

//   phone: Yup.string()
//     .required('Phone is required')
//     .matches(/^\d{10}$/, 'Phone must be 10 digits'),

//   password: Yup.string()
//     .required('Password is required')
//     .min(6, 'Password must be at least 6 characters')
//     .test('password-smart', function (value) {
//       const res = validatePasswordSmart(value);
//       return res === true ? true : this.createError({ message: res });
//     }),

//   confirmPassword: Yup.string()
//     .required('Confirm password is required')
//     .oneOf([Yup.ref('password')], 'Passwords must match')
// });

// export const loginSchema = Yup.object().shape({
//   email: Yup.string()
//     .required('Email is required')
//     .matches(emailRegex, 'Enter a valid email (TLD 2-3 letters)')
//     .trim(),
//   password: Yup.string().required('Password is required')
// });

// export const postSchema = Yup.object().shape({
//   title: Yup.string()
//     .required('Title is required')
//     .test('no-leading-space', 'Title cannot start with space', (v) => (v ? v[0] !== ' ' : false)),
//   description: Yup.string()
//     .required('Description is required')
//     .max(100, 'Description must be max 100 characters')
//     .test('no-leading-space', 'Description cannot start with space', (v) => (v ? v[0] !== ' ' : false))
// });

// export const profileSchema = Yup.object().shape({
//   name: Yup.string()
//     .required('Name is required')
//     .test('no-leading-space', 'Name cannot start with space', (v) => (v ? v[0] !== ' ' : false))
//     .test('min-10-nospace', 'Name must be at least 10 characters (excluding spaces)', (v) => nonSpaceLength(v) >= 10),

//   address: Yup.string()
//     .nullable()
//     .test('no-leading-space', 'Address cannot start with space', (v) => (!v ? true : v[0] !== ' ')),

//   // ✅ Optional password change (same smart behavior)
//   password: Yup.string()
//     .nullable()
//     .test('min-if-provided', 'Password must be at least 6 characters', (v) => {
//       if (!v) return true;
//       return v.length >= 6;
//     })
//     .test('password-smart-if-provided', function (value) {
//       if (!value) return true;
//       const res = validatePasswordSmart(value);
//       return res === true ? true : this.createError({ message: res });
//     })
// });




// ✅ src/utils/validation.js  (FULL UPDATED)
import * as Yup from 'yup';

// Per requirement: email should have TLD of 2-3 letters after last dot.
export const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,3}$/;

export function nonSpaceLength(str) {
  return (str || '').replace(/\s/g, '').length;
}

// ✅ Smart password rule (min 6 + at least 1 letter + at least 1 number)
function validatePasswordSmart(value) {
  const v = value || '';
  const hasLetter = /[A-Za-z]/.test(v);
  const hasNumber = /\d/.test(v);

  if (!hasLetter && hasNumber) return 'Password must contain at least one letter';
  if (hasLetter && !hasNumber) return 'Password must contain at least one number';
  if (!hasLetter && !hasNumber) return 'Password must contain letters and numbers';
  return true;
}

export const signupSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name is required')
    .test('no-leading-space', 'Name cannot start with space', (v) => (v ? v[0] !== ' ' : false))
    .test(
      'min-10-nospace',
      'Name must be at least 10 characters (excluding spaces)',
      (v) => nonSpaceLength(v) >= 10
    ),

  email: Yup.string()
    .required('Email is required')
    .matches(emailRegex, 'Enter a valid email (TLD 2-3 letters)')
    .trim(),

  // ✅ Phone: show "Letters not allowed" if any non-digit, and enforce exactly 10 digits
  phone: Yup.string()
    .required('Phone is required')
    .test('digits-only', 'Letters not allowed', (v) => {
      if (!v) return false;
      return /^\d*$/.test(v);
    })
    .length(10, 'Phone must be 10 digits'),

  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters')
    .test('password-smart', function (value) {
      const res = validatePasswordSmart(value);
      return res === true ? true : this.createError({ message: res });
    }),

  confirmPassword: Yup.string()
    .required('Confirm password is required')
    .oneOf([Yup.ref('password')], 'Passwords must match')
});

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required')
    .matches(emailRegex, 'Enter a valid email (TLD 2-3 letters)')
    .trim(),
  password: Yup.string().required('Password is required')
});

export const postSchema = Yup.object().shape({
  title: Yup.string()
    .required('Title is required')
    .test('no-leading-space', 'Title cannot start with space', (v) => (v ? v[0] !== ' ' : false)),
  description: Yup.string()
    .required('Description is required')
    .max(100, 'Description must be max 100 characters')
    .test('no-leading-space', 'Description cannot start with space', (v) => (v ? v[0] !== ' ' : false))
});

export const profileSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name is required')
    .test('no-leading-space', 'Name cannot start with space', (v) => (v ? v[0] !== ' ' : false))
    .test(
      'min-10-nospace',
      'Name must be at least 10 characters (excluding spaces)',
      (v) => nonSpaceLength(v) >= 10
    ),

  address: Yup.string()
    .nullable()
    .test('no-leading-space', 'Address cannot start with space', (v) => (!v ? true : v[0] !== ' ')),

  // ✅ Optional password change (same smart behavior)
  password: Yup.string()
    .nullable()
    .test('min-if-provided', 'Password must be at least 6 characters', (v) => {
      if (!v) return true;
      return v.length >= 6;
    })
    .test('password-smart-if-provided', function (value) {
      if (!value) return true;
      const res = validatePasswordSmart(value);
      return res === true ? true : this.createError({ message: res });
    })
});
