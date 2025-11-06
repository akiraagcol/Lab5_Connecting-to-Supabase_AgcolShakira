import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { supabase } from "../supabase/supabaseClient";

export default function AddItem({ onAdd }) {
  const [newItem, setNewItem] = useState("");

  const addItem = async () => {
    if (newItem.trim() === "") return;

    const { data, error } = await supabase
      .from("tobuy")
      .insert([{ item: newItem }])
      .select();

    if (error) {
      console.log("❌ Insert error:", error.message);
    } else {
      onAdd(data[0]);
      setNewItem("");
    }
  };

  return (
    <View style={styles.inputRow}>
      <TextInput
        placeholder="add something to buy..."
        placeholderTextColor="#A26E79"
        value={newItem}
        onChangeText={setNewItem}
        style={styles.input}
      />
      <TouchableOpacity style={styles.addBtn} onPress={addItem}>
        <Text style={styles.addText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 25,
    paddingHorizontal: 18,
    height: 45,
    color: "#800F2F",
    fontSize: 15,
  },
  addBtn: {
    backgroundColor: "#FB6F92",
    borderRadius: 25,
    width: 45,
    height: 45,
    marginLeft: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  addText: { color: "white", fontSize: 24, fontWeight: "bold" },
});
