import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  saldo: number;
}

const TarjetaSaldo = ({ saldo }: Props) => {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>Saldo disponible: L.{saldo}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 20,
    marginVertical: 10,
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default TarjetaSaldo;
