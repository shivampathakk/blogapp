import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function TextField({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  error,
  touched,
  keyboardType,
  secureTextEntry,
  showEyeToggle
}) {
  const [hidden, setHidden] = useState(!!secureTextEntry);
  const showError = !!error && !!touched;

  return (
    <View style={styles.wrap}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputRow}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onBlur={onBlur}
          placeholder={placeholder}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry ? hidden : false}
          style={[styles.input, showError && styles.inputErr]}
          placeholderTextColor="#9CA3AF"
        />
        {showEyeToggle && secureTextEntry ? (
          <Pressable onPress={() => setHidden((s) => !s)} style={styles.eyeBtn}>
            <Icon name={hidden ? 'eye-off-outline' : 'eye-outline'} size={20} color="#111827" />
          </Pressable>
        ) : null}
      </View>
      {showError ? <Text style={styles.err}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  label: { marginBottom: 6, color: '#111827', fontWeight: '700' },
  inputRow: { position: 'relative' },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingRight: 42,
    backgroundColor: '#FFFFFF',
    color: '#111827'
  },
  inputErr: { borderColor: '#EF4444' },
  err: { marginTop: 6, color: '#EF4444', fontSize: 12 },
  eyeBtn: { position: 'absolute', right: 10, top: 14 }
});
