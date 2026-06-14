import React, { useEffect, useState, useRef } from 'react';
import { SafeAreaView, View, Button, StyleSheet, Text, Platform } from 'react-native';
import PersonForm from '../Components/PersonForm';
import PersonList from '../Components/PersonList';
import { initDB, getPersons, addPerson, updatePerson, deletePerson } from './utils/db';

let Notifications;
try {
  Notifications = require('expo-notifications');
} catch (e) {
  console.warn('Could not resolve expo-notifications. Using stub notifications.');
  Notifications = {
    setNotificationHandler: () => {},
    addNotificationReceivedListener: () => ({ remove: () => {} }),
    addNotificationResponseReceivedListener: () => ({ remove: () => {} }),
    scheduleNotificationAsync: async () => {},
    getPermissionsAsync: async () => ({ status: 'granted' }),
    requestPermissionsAsync: async () => ({ status: 'granted' }),
  };
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [persons, setPersons] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    initDB().then(load).catch(err => console.log('DB init error', err));
    registerForPushNotificationsAsync();

    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      // not used but can be logged
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      // handle tap on notification if needed
    });

    return () => {
      if (notificationListener.current && typeof notificationListener.current.remove === 'function') {
        notificationListener.current.remove();
      }
      if (responseListener.current && typeof responseListener.current.remove === 'function') {
        responseListener.current.remove();
      }
    };
  }, []);

  const load = () => {
    getPersons().then(setPersons).catch(err => console.log(err));
  };

  const handleAdd = async (person) => {
    try {
      const id = await addPerson(person);
      await scheduleImmediateNotification(`Registro creado`, `${person.name} ha sido registrado.`);
      setShowForm(false);
      load();
    } catch (e) {
      console.log(e);
    }
  };

  const handleUpdate = async (person) => {
    try {
      await updatePerson(person);
      await scheduleImmediateNotification(`Registro actualizado`, `${person.name} ha sido actualizado.`);
      setEditing(null);
      setShowForm(false);
      load();
    } catch (e) {
      console.log(e);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePerson(id);
      load();
    } catch (e) {
      console.log(e);
    }
  };

  const scheduleImmediateNotification = async (title, body) => {
    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: null
    });
  };

  return (
    <SafeAreaView style={{flex:1}}>
      <View style={styles.header}>
        <Text style={styles.title}>Registro de Personas</Text>
        <Button title={showForm ? "Cerrar" : "Nuevo"} onPress={() => { setShowForm(!showForm); setEditing(null); }} />
      </View>

      {showForm ? (
        <PersonForm
          initial={editing || {}}
          submitLabel={editing ? 'Actualizar' : 'Crear'}
          onSubmit={editing ? handleUpdate : handleAdd}
        />
      ) : null}

      <PersonList persons={persons} onEdit={(p) => { setEditing(p); setShowForm(true); }} onDelete={handleDelete} />
    </SafeAreaView>
  );
}

async function registerForPushNotificationsAsync() {
  // fall back to Platform check when expo-device is not available
  if (Platform.OS !== 'web') {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.log('Permiso de notificaciones no concedido!');
      return;
    }
  } else {
    console.log('Se necesita un dispositivo físico para recibir notificaciones.');
  }
}

const styles = StyleSheet.create({
  header: { padding: 12, flexDirection:'row', justifyContent:'space-between', alignItems:'center', borderBottomWidth:1, borderColor:'#eee' },
  title: { fontSize:18, fontWeight:'700' }
});
