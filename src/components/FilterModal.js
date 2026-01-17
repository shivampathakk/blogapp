import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function FilterModal({ visible, onClose, sortValue, setSortValue }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Sort posts</Text>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={sortValue} onValueChange={(v) => setSortValue(v)}>
              <Picker.Item label="Title (A-Z)" value="AZ" />
              <Picker.Item label="Title (Z-A)" value="ZA" />
            </Picker>
          </View>
          <Pressable style={styles.btn} onPress={onClose}>
            <Text style={styles.btnTxt}>Apply</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  sheet: { width: '100%', backgroundColor: 'white', borderRadius: 16, padding: 16 },
  title: { fontSize: 18, fontWeight: '800', color: '#111827', marginBottom: 10 },
  pickerWrap: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, overflow: 'hidden' },
  btn: { marginTop: 12, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#111827' },
  btnTxt: { color: 'white', fontWeight: '800' }
});
