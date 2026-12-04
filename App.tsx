import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenidos a la UETS esta es nuestra casa como Don Bosco seguimos soñando con un futuro mejor y lo vamos a lograr con nuestros estudiantes</Text>

      <Text>Menú principal</Text>
      <Button title="Oferta Academica"
        onPress={() => Alert.alert('Oferta Academica')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos')} />
    </View>
  );
}