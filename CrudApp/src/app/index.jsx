import { useContext, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";

import { SafeAreaView } from "react-native-safe-area-context";
import { Inter_500Medium, useFonts } from "@expo-google-fonts/inter";
import { Lobster_400Regular } from "@expo-google-fonts/lobster";
import Animated, { LinearTransition } from "react-native-reanimated";

import { TODO_ITEMS } from "../../data/todos";
import HeaderItem from "./components/HeaderItem";
import { ThemeContext } from "../../context/ThemeContext";
import RenderItem from "./components/RenderItem";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const { theme, colorScheme } = useContext(ThemeContext);

  const [loaded, error] = useFonts({
    Inter: Inter_500Medium,
    Lobster: Lobster_400Regular,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem("TodoApp");
        const storageTodos = jsonValue !== null ? JSON.parse(jsonValue) : null;

        if (storageTodos && storageTodos.length) {
          setTodos(storageTodos);
        } else {
          setTodos(TODO_ITEMS.sort((a, b) => b.id - a.id));
        }
      } catch (e) {
        console.error(e);
      }
    };

    fetchData();
  }, [TODO_ITEMS]);

  useEffect(() => {
    const storeData = async () => {
      try {
        const jsonValue = JSON.stringify(todos);
        await AsyncStorage.setItem("TodoApp", jsonValue);
      } catch (e) {
        console.error(e);
      }
    };

    storeData();
  }, [todos]);

  if (!loaded && !error) {
    return null;
  }

  const handleAddTodo = () => {
    const trimmedInput = input.trim();

    if (!trimmedInput) return;

    const newTodo = { id: Date.now(), title: trimmedInput, completed: false };
    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
  };

  const handleDeleteTodo = (id) => {
    const deleteTodo = () => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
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
    setTodos((prev) =>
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
        backgroundColor: theme.text,
      }}
    />
  );
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <HeaderItem
        addTodo={handleAddTodo}
        Lobster={"Lobster"}
        input={input}
        setInput={setInput}
      />

      <Animated.FlatList
        itemLayoutAnimation={LinearTransition}
        keyboardDismissMode="on-drag"
        style={[styles.flatList, { backgroundColor: theme.background }]}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 20,
          paddingHorizontal: 32,
        }}
        ItemSeparatorComponent={seperator}
        ListEmptyComponent={emptyList}
        ListFooterComponent={seperator}
        data={todos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <RenderItem
            item={item}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
          />
        )}
      />

      {/* Styling the status bar */}
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#4A5568",
  },

  text: {
    fontSize: 20,
    fontFamily: "Inter",
    width: 200,
  },
});
