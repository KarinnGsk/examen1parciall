import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import UsuarioProvider from "./contextos/UsuarioProvider";
import Inicio from "./pantallas/inicio";
import Transferencias from "./pantallas/Transferencias";
import PagosServicios from "./pantallas/PagosServicios";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <UsuarioProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Inicio" component={Inicio} />
          <Tab.Screen name="Transferencias" component={Transferencias} />
          <Tab.Screen name="Pagos" component={PagosServicios} />
        </Tab.Navigator>
      </NavigationContainer>
    </UsuarioProvider>
  );
}
