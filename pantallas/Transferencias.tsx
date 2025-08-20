import React, { useContext, useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import ContextoUsuario from "../contextos/ContextoUsuario";

const Transferencias = () => {
  const { transferir } = useContext(ContextoUsuario);
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const enviar = () => {
    const montoNum = parseFloat(monto);
    if (!descripcion || isNaN(montoNum)) {
      Alert.alert("Error", "Ingresa una descripción y monto válido");
      return;
    }
    const exito = transferir(montoNum, descripcion);
    if (!exito) Alert.alert("Error", "Saldo insuficiente");
    else {
      Alert.alert("Éxito", "Transferencia realizada");
      setMonto("");
      setDescripcion("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Nueva transferencia</Text>
      <TextInput
        style={styles.input}
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
      />
      <TextInput
        style={styles.input}
        placeholder="Monto"
        keyboardType="numeric"
        value={monto}
        onChangeText={setMonto}
      />
      <Button title="Transferir" onPress={enviar} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});

export default Transferencias;
