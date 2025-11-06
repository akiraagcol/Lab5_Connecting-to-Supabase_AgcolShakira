import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { supabase } from "./supabase/supabaseClient";
import AddItem from "./components/AddItem";
import ItemList from "./components/ItemList";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("tobuy").select("*").order("id", { ascending: true });
    if (error) {
      console.log("❌ Fetch error:", error.message);
    } else {
      setItems(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchList();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FB6F92" />
        <Text style={styles.loadingText}>loading your to-buy list 💗</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛍️ My To-Buy List</Text>
      <AddItem onAdd={(newItem) => setItems([...items, newItem])} />
      <ItemList items={items} setItems={setItems} />
      <TouchableOpacity style={styles.refreshBtn} onPress={fetchList}>
        <Text style={styles.refreshText}>🔄 refresh list</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: "#FFE5EC" },
  header: {
    fontSize: 28,
    fontWeight: "600",
    color: "#800F2F",
    textAlign: "center",
    marginBottom: 20,
  },
  refreshBtn: {
    backgroundColor: "#FFB3C6",
    borderRadius: 30,
    marginTop: 15,
    paddingVertical: 12,
    alignItems: "center",
  },
  refreshText: { color: "white", fontWeight: "600", fontSize: 16 },
  loadingText: { marginTop: 20, color: "#800F2F", fontStyle: "italic" },
});
