import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen({ navigation }) {
  const [animal, setAnimal] = useState("dog");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select your favorite animal:</Text>

      <Picker
        selectedValue={animal}
        style={styles.picker}
        onValueChange={(itemValue) => setAnimal(itemValue)}
      >
        <Picker.Item label="🐶 Dog" value="dog" />
        <Picker.Item label="🐱 Cat" value="cat" />
        <Picker.Item label="🐘 Elephant" value="elephant" />
        <Picker.Item label="🦁 Lion" value="lion" />
        <Picker.Item label="🐬 Dolphin" value="dolphin" />
      </Picker>

      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("Detail", { animal })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 18, marginBottom: 20, textAlign: "center" },
  picker: { height: 50, marginBottom: 30 },
});

