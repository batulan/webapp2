import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Picker } from '@react-native-picker/picker';

export default function TimerScreen() {
  const [selectedZone, setSelectedZone] = React.useState('1');
  const [duration, setDuration] = React.useState('15');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manual Timer</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Select Zone</Text>
        <Picker
          selectedValue={selectedZone}
          onValueChange={(itemValue) => setSelectedZone(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Zone 1" value="1" />
          <Picker.Item label="Zone 2" value="2" />
          <Picker.Item label="Zone 3" value="3" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Duration (minutes)</Text>
        <Picker
          selectedValue={duration}
          onValueChange={(itemValue) => setDuration(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="5 minutes" value="5" />
          <Picker.Item label="15 minutes" value="15" />
          <Picker.Item label="30 minutes" value="30" />
          <Picker.Item label="45 minutes" value="45" />
          <Picker.Item label="60 minutes" value="60" />
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2196F3',
  },
  formGroup: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#666',
  },
  picker: {
    backgroundColor: '#fff',
  },
});