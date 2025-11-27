import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image} from 'react-native';
import { NavigationContainer, useNavigation} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator} from '@react-navigation/native-stack';

//import Ionicons from 'react-native-vector-icons/Ionicons'; resolve depois

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
import Ionicons from 'react-native-vector-icons/Ionicons';

//impoertando as funções para o banco de dados

import { openDatabase, createTableUsuario, createTableHexatombe, insertDefaultHexatombe, insertDefaultUsuarios, deleteAllHexatombe, deleteAllUsuario, dropTables} from './banco/config';
import React, {useEffect} from 'react'; //tipo evento no js

//importanto as telas

import Home from './components/home';
import Usuarios from './components/usuarios';
import Addusuario from './components/addusuario';
import StackHome from './components/stackhome';
import StackUsuarios from './components/stackusuarios';

export default function App() {
 async function initializeDatabase() {
  //abrindo o banco de dados quando o componente for montado, dentor d avariavel vai ficar a linha de conexão
    const db = await openDatabase();

    if (db) await createTableUsuario(db); 
    if (db) await createTableHexatombe(db);

    if (db) await insertDefaultUsuarios(db);
    if (db) await insertDefaultHexatombe(db);
  }

  useEffect(() => {
    initializeDatabase();
  }, []); 

  return (
    <NavigationContainer>
          <Tab.Navigator screenOptions={(
            { route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName = "";
    
              if (route.name === 'Home') {
                iconName = focused
                  ? 'home'
                  : 'home-outline';
              } else if (route.name === 'Usuarios') {
                iconName = focused ? 'star' : 'star-outline';
              }
    
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: 'purple',
            tabBarInactiveTintColor: 'gray',
          })}>
            <Tab.Screen name="Home" component={StackHome} options={{ headerShown: false }}/>
            <Tab.Screen name="Usuarios" component={StackUsuarios} options={{ headerShown: false }}/>
          </Tab.Navigator>      
        </NavigationContainer>
  );
}
