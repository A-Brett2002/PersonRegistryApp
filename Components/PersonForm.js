import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';

export default function PersonForm({ onSubmit, initial = {}, submitLabel = 'Guardar' }) {
  const [name, setName] = useState(initial.name || '');
  const [age, setAge] = useState(initial.age ? String(initial.age) : '');
  const [email, setEmail] = useState(initial.email || '');
  const [phone, setPhone] = useState(initial.phone || '');
  const [notes, setNotes] = useState(initial.notes || '');

  useEffect(() => {
    setName(initial.name || '');
    setAge(initial.age ? String(initial.age) : '');
    setEmail(initial.email || '');
    setPhone(initial.phone || '');
    setNotes(initial.notes || '');
  }, [initial]);

  const handleSubmit = () => {
    if (!name.trim()) return alert('El nombre es obligatorio');
    onSubmit({
      id: initial.id,
      name: name.trim(),
      age: age ? parseInt(age, 10) : null,
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim()
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre *</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nombre" />
      <Text style={styles.label}>Edad</Text>
      <TextInput style={styles.input} value={age} onChangeText={setAge} placeholder="Edad" keyboardType="numeric" />
      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
      <Text style={styles.label}>Teléfono</Text>
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Teléfono" keyboardType="phone-pad" />
      <Text style={styles.label}>Notas</Text>
      <TextInput style={[styles.input, {height:80}]} value={notes} onChangeText={setNotes} placeholder="Notas" multiline />
      <Button title={submitLabel} onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 6 },
  label: { fontWeight: '600', marginBottom: 4 }
});
