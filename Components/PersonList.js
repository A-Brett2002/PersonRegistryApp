import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function PersonList({ persons, onEdit, onDelete }) {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={{flex:1}}>
        <Text style={styles.name}>{item.name} {item.age ? `· ${item.age}` : ''}</Text>
        {item.email ? <Text style={styles.sub}>{item.email}</Text> : null}
        {item.phone ? <Text style={styles.sub}>{item.phone}</Text> : null}
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn} onPress={() => onEdit(item)}>
          <Text style={styles.btnText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, {backgroundColor:'#e74c3c'}]} onPress={() => {
          Alert.alert('Eliminar', `Eliminar a ${item.name}?`, [
            {text:'Cancelar', style:'cancel'},
            {text:'Eliminar', style:'destructive', onPress:() => onDelete(item.id)}
          ]);
        }}>
          <Text style={styles.btnText}>Borrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      data={persons}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      ListEmptyComponent={<Text style={{padding:20, textAlign:'center'}}>No hay registros</Text>}
    />
  );
}

const styles = StyleSheet.create({
  item: { flexDirection:'row', padding:12, borderBottomWidth:1, borderColor:'#eee', alignItems:'center' },
  name: { fontWeight:'700' },
  sub: { color:'#555' },
  actions: { flexDirection:'column', marginLeft:10 },
  btn: { backgroundColor:'#3498db', padding:6, borderRadius:6, marginBottom:6 },
  btnText: { color:'#fff' }
});
