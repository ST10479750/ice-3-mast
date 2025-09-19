import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function DetailScreen({ route }) {
  const { animal } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Your favorite animal is:{" "}
        {animal.charAt(0).toUpperCase() + animal.slice(1)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 22, fontWeight: "bold", color: "blue" },
});
