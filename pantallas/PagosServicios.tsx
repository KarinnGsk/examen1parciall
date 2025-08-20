import React, { useContext, useState } from "react";
import { View, Text, Button, Alert, StyleSheet } from "react-native";
import ContextoUsuario from "../contextos/ContextoUsuario";

const PagosServicios = () => {
  const { transferir } = useContext(ContextoUsuario);

  const pagar = (servicio: string, monto: number) => {
    const exito = transferir(monto, `Pago ${servicio}`);
    if (!exito) Alert.alert("Error", "Saldo insuficiente");
    else Alert.alert("Éxito", `Pago de ${servicio} realizado`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pagos de Servicios</Text>
      <Button title="Pagar Energía L.1000" onPress={() => pagar("Energía", 1000)} />
      <Button title="Pagar Agua L.800" onPress={() => pagar("Agua", 800)} />
      <Button title="Pagar Internet L.1200" onPress={() => pagar("Internet", 1200)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
});

export default PagosServicios;
