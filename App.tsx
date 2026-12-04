import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Bienvenidos a la UETS esta es nuestra casa como Don Bosco seguimos soñando con un futuro mejor y lo vamos a lograr con nuestros estudiantes</Text>

      <Text>David Auquilla</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios')} />
    </View>
  );
}