import { StatusBar } from 'expo-status-bar';
import { createNativeStackNavigator} from '@react-navigation/native-stack';
import { NavigationContainer, useNavigation} from '@react-navigation/native';

import Home from './home';
import Usuarios from './usuarios';
import Addusuario from './addusuario';

const Stack = createNativeStackNavigator();

export default function StackUsuarios() {
  return (
      <Stack.Navigator>
        <Stack.Screen name="Usuarios" component={Usuarios} options={{ headerShown: false }}/>
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }}/>
        <Stack.Screen name="Addusuario" component={Addusuario} options={{ headerShown: false }}/>
      </Stack.Navigator>
  );
}