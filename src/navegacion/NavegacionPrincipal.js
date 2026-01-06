import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Inicio from '../pantallas/Inicio';
import MiBiblioteca from '../pantallas/MiBiblioteca';
import RegistrarLibro from '../pantallas/RegistrarLibro';
import Perfil from '../pantallas/Perfil';
import { MaterialIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function NavegacionPrincipal() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Inicio') iconName = 'home';
            else if (route.name === 'Biblioteca') iconName = 'menu-book';
            else if (route.name === 'Registrar') iconName = 'add-circle';
            else if (route.name === 'Perfil') iconName = 'person';
            return <MaterialIcons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Inicio" component={Inicio} />
        <Tab.Screen name="Biblioteca" component={MiBiblioteca} />
        <Tab.Screen name="Registrar" component={RegistrarLibro} />
        <Tab.Screen name="Perfil" component={Perfil} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
