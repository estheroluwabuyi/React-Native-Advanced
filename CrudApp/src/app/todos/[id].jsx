import { useLocalSearchParams, useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";

import { SafeAreaView } from "react-native-safe-area-context";
import { Inter_500Medium, useFonts } from "@expo-google-fonts/inter";
import { Lobster_400Regular } from "@expo-google-fonts/lobster";
import { ThemeContext } from "../../../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { TODO_ITEMS } from "../../../data/todos";

const EditScreen = () => {
  const { theme, colorScheme, setColorScheme } = useContext(ThemeContext);

  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [todo, setTodo] = useState([]);

  const [loaded, error] = useFonts({
    Inter: Inter_500Medium,
    Lobster: Lobster_400Regular,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem("TodoApp");
        const storageTodos = jsonValue !== null ? JSON.parse(jsonValue) : null;
        const source =
          storageTodos && storageTodos.length ? storageTodos : TODO_ITEMS;

        const myTodo = source.find((t) => t.id.toString() === String(id));
        setTodo(myTodo ?? null);
      } catch (e) {
        console.error(e);
      }
    };

    fetchData();
  }, [id]);

  if (!loaded && !error) {
    return null;
  }

  const styles = createStyles(theme, colorScheme);

  const handleSave = async () => {
    if (!todo) return;

    try {
      const jsonValue = await AsyncStorage.getItem("TodoApp");
      const storageTodos = jsonValue !== null ? JSON.parse(jsonValue) : [];

      // If storage was empty, start from the default items
      const base = storageTodos.length ? storageTodos : TODO_ITEMS;

      const allTodos = base.map((t) => (t.id === todo.id ? todo : t));

      await AsyncStorage.setItem("TodoApp", JSON.stringify(allTodos));
      router.push("/");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Edit todo"
          placeholderTextColor="gray"
          value={todo?.title || ""}
          onChangeText={(text) => setTodo((prev) => ({ ...prev, title: text }))}
          onSubmitEditing={handleSave}
          returnKeyType="done"
        />

        <Pressable
          style={{ marginLeft: 10 }}
          onPress={() =>
            setColorScheme(colorScheme === "light" ? "dark" : "light")
          }
        >
          <Ionicons
            name={colorScheme === "dark" ? "moon" : "sunny"}
            size={25}
            color={theme.text}
            style={{ width: 25 }}
          />
        </Pressable>
      </View>

      <View style={styles.inputContainer}>
        <Pressable
          onPress={() => router.push("/")}
          style={[styles.saveBtn, { backgroundColor: "red" }]}
        >
          <Text style={styles.saveBtnText}>Cancel</Text>
        </Pressable>
        <Pressable onPress={handleSave} style={styles.saveBtn}>
          <Text style={[styles.saveBtnText, { color: "white" }]}>Save</Text>
        </Pressable>
      </View>

      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </SafeAreaView>
  );
};

export default EditScreen;

function createStyles(theme, colorScheme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      width: "100%",
      backgroundColor: theme.background,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      padding: 10,
      gap: 6,
      width: "100%",
      maxWidth: 1024,
      marginHorizontal: "auto",
      pointerEvents: "auto",
    },
    input: {
      flex: 1,
      borderColor: "gray",
      borderWidth: 1,
      padding: 10,
      marginRight: 10,
      fontSize: 18,
      minWidth: 0,
      color: theme.text,
      fontFamily: "Inter",
    },
    saveBtn: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 5,
      backgroundColor: theme.button ?? "#6C8EF5",
    },
    saveBtnText: {
      fontSize: 18,
      color: theme.text,
    },
  });
}
