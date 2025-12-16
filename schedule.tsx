import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Picker } from '@react-native-picker/picker';

export default function ScheduleScreen() {
  const [selectedZone, setSelectedZone] = React.useState('1');
  const [selectedTime, setSelectedTime] = React.useState('6:00');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Irrigation Schedule</Text>
      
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
        <Text style={styles.label}>Select Time</Text>
        <Picker
          selectedValue={selectedTime}
          onValueChange={(itemValue) => setSelectedTime(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="6:00 AM" value="6:00" />
          <Picker.Item label="7:00 AM" value="7:00" />
          <Picker.Item label="8:00 AM" value="8:00" />
          <Picker.Item label="6:00 PM" value="18:00" />
          <Picker.Item label="7:00 PM" value="19:00" />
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