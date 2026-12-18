import { useLocalSearchParams, useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";

import { SafeAreaView } from "react-native-safe-area-context";
import { Inter_500Medium, useFonts } from "@expo-google-fonts/inter";
import { Lobster_400Regular } from "@expo-google-fonts/lobster";
import Animated, { LinearTransition } from "react-native-reanimated";
import { ThemeContext } from "../../../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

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
    const fetchData = async (id) => {
      try {
        const jsonValue = await AsyncStorage.getItem("TodoApp");
        const storagetodos = jsonValue !== null ? JSON.parse(jsonValue) : null;

        if (storagetodos && storagetodos.length) {
          const myTodo = storagetodos.find((todo) => todo.id.toString() === id);
          setTodo(myTodo);
        } else {
          setTodo(TODO_ITEMS.sort((a, b) => b.id - a.id));
        }
      } catch (e) {
        console.log(error);
      }
    };

    fetchData(id);
  }, [id]);

  if (!loaded && !error) {
    return null;
  }

  const styles = createStyles(theme, colorScheme);

  const handleSave = async () => {
    try {
      const savedTodo = { ...todo, title: todo.title };

      const jsonValue = await AsyncStorage.getItem("TodoApp");
      const storagetodos = jsonValue !== null ? JSON.parse(jsonValue) : null;

      if (storagetodos && storagetodos.length) {
        const otherTodos = storagetodos.filter(
          (todo) => todo.id === savedTodo.id,
        );
        const allTodos = { ...otherTodos, savedTodo };
        await AsyncStorage.setItem("TodoApp", JSON.stringify(allTodos));
      } else {
        await AsyncStorage.setItem("TodoApp", JSON.stringify(savedTodo));
      }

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
        <Pressable onPress={handleSave} style={styles.saveBtn}>
          <Text style={[styles.saveBtnText, { color: "white" }]}>Save</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/")}
          style={[styles.saveBtn, { backgroundColor: "red" }]}
        >
          <Text style={styles.saveBtnText}>Cancel</Text>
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
