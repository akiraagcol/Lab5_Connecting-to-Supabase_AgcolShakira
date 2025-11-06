import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { supabase } from "../supabase/supabaseClient";

export default function ItemList({ items, setItems }) {
  const deleteItem = async (name) => {
    const { error } = await supabase.from("tobuy").delete().eq("item", name);
    if (error) {
      console.log("❌ Delete error:", error.message);
    } else {
      setItems(items.filter((i) => i.item !== name));
    }
  };

  return (
    <ScrollView style={{ width: "100%" }}>
      {items.length === 0 ? (
        <Text style={styles.emptyText}>your list is empty 🩷</Text>
      ) : (
        items.map((i, index) => (
          <View key={index} style={styles.itemRow}>
            <Text style={styles.itemText}>🛒 {i.item}</Text>
            <TouchableOpacity onPress={() => deleteItem(i.item)}>
              <Text style={styles.deleteText}>✖</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 20,
    marginBottom: 10,
    alignItems: "center",
  },
  itemText: { color: "#800F2F", fontSize: 16 },
  deleteText: { color: "#FB6F92", fontSize: 18, fontWeight: "bold" },
  emptyText: { textAlign: "center", color: "#A26E79", fontStyle: "italic", marginTop: 10 },
});
