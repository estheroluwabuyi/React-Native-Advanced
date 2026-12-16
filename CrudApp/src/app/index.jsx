import Checkbox from "expo-checkbox";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TODO_ITEMS } from "../../data/todos";
import HeaderItem from "./components/HeaderItem";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function Home() {
  // to sort the todos in descending order based on their id
  // const [data, setData] = useState(TODO_ITEMS.sort((a, b) => b.id - a.id));
  const [data, setData] = useState(TODO_ITEMS);
  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    const trimmedInput = input.trim();

    if (!trimmedInput) return;

    const newTodo = { id: Date.now(), title: trimmedInput, completed: false };
    setData((prev) => [newTodo, ...prev]);
    setInput("");
  };

  const handleDeleteTodo = (id) => {
    const deleteTodo = () => {
      setData((prev) => prev.filter((todo) => todo.id !== id));
    };

    if (Platform.OS === "web") {
      if (window.confirm("Are you sure you want to delete this todo?")) {
        deleteTodo();
      }
    } else {
      Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
        {
          text: "Cancel",
          style: "cancel",
        },

        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteTodo();
          },
        },
      ]);
    }
  };

  const handleToggleTodo = (id) => {
    setData((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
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
        ListFooterComponent={seperator}
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 20 }}
            >
              <Checkbox
                value={item.completed}
                onValueChange={() => handleToggleTodo(item.id)}
                color="#6C8EF5"
              />

              <View style={{ position: "relative", justifyContent: "center" }}>
                <Text style={styles.text}>{item.title}</Text>

                {item.completed && (
                  <View
                    style={{
                      position: "absolute",
                      height: 2,
                      backgroundColor: "#F87171",
                      width: "100%",
                    }}
                  />
                )}
              </View>
            </View>

            <Pressable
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
              onPress={() => handleDeleteTodo(item.id)}
            >
              <Ionicons name="trash" size={20} color="#181A20" />
            </Pressable>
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
