import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function PrimaryButton({ title, onPress, loading, style, disabled }) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      style={[styles.btn, isDisabled && styles.btnDisabled, style]}
      disabled={isDisabled}
    >
      {loading ? <ActivityIndicator /> : <Text style={styles.txt}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827'
  },
  btnDisabled: {
    opacity: 0.6
  },
  txt: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700'
  }
});
