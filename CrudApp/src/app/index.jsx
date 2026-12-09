import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TODO_ITEMS } from "../../data/todos";
import HeaderItem from "./components/HeaderItem";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function Home() {
  const [data, setData] = useState(TODO_ITEMS);
  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    const trimmedInput = input.trim();

    if (!trimmedInput) return;

    const newTodo = { id: Date.now(), title: trimmedInput, completed: false };
    setData((prev) => [newTodo, ...prev]);
  };

  const emptyList = (
    <Text className="text-[11rem] font-extrabold uppercase">No Items!</Text>
  );
  const seperator = (
    <View
      style={{
        width: "100%",
        height: 1,
        marginVertical: 10,
        backgroundColor: "#f7f9fc",
      }}
    />
  );
  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 20,
          backgroundColor: "#181A20",
        }}
      >
        <HeaderItem addTodo={handleAddTodo} input={input} setInput={setInput} />
      </View>

      <FlatList
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 20,
          paddingHorizontal: 32,
        }}
        ItemSeparatorComponent={seperator}
        ListEmptyComponent={emptyList}
        // ListHeaderComponent={HeaderItem}
        ListFooterComponent={seperator}
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.text}>{item.title}</Text>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: "#F87171",
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 2,
                borderColor: "#666666",
              }}
            >
              <Ionicons name="trash" size={20} color="#181A20" />
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4A5568",
  },
  flatList: {
    backgroundColor: "#181A20",
  },
  text: {
    fontSize: 20,
    color: "#f7f9fc",
  },
});
