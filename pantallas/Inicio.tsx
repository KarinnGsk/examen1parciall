import React, { useContext } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import ContextoUsuario from "../contextos/ContextoUsuario";

const Inicio = () => {
  const { usuario, depositar } = useContext(ContextoUsuario);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido 👋</Text>
      <Text style={styles.saldo}>Saldo actual: L.{usuario.saldo}</Text>
      <Button title="Depositar L.500" onPress={depositar} />
      <Text style={styles.subtitulo}>Transacciones recientes:</Text>
      <FlatList
        data={usuario.transacciones}
        renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
        keyExtractor={(_, index) => index.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  saldo: { fontSize: 18, marginBottom: 10 },
  subtitulo: { marginTop: 20, fontWeight: "bold" },
  item: { marginTop: 5, fontSize: 16 },
});

export default Inicio;
