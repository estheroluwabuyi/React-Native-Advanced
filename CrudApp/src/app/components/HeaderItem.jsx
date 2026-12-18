import { Ionicons } from "@expo/vector-icons";

import { useContext } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { ThemeContext } from "../../../context/ThemeContext";

const HeaderItem = ({ input, setInput, addTodo, Lobster }) => {
  const { colorScheme, setColorScheme, theme } = useContext(ThemeContext);

  return (
    <View
      style={{
        paddingHorizontal: 20,
        paddingTop: 20,
        backgroundColor: theme.background,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          gap: 16,
        }}
      >
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#666666",
            borderRadius: 10,
            padding: 10,
            backgroundColor: theme.inputBg,
            flex: 3,
            color: theme.text,
            outline: "none",
          }}
          value={input}
          onChangeText={setInput}
          //to add a todo when the user presses the "Enter" key on the keyboard
          onSubmitEditing={addTodo}
          returnKeyType="done"
        />

        <Pressable
          style={{
            backgroundColor: theme.button,
            flex: 1,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={addTodo}
        >
          <Text
            style={{
              color: "#f7f9fc",
              fontSize: 18,
              fontWeight: 500,
              fontFamily: Lobster,
            }}
          >
            Add
          </Text>
        </Pressable>

        <Pressable
          style={{ marginLeft: 10 }}
          onPress={() =>
            setColorScheme(colorScheme === "light" ? "dark" : "light")
          }
        >
          {colorScheme === "dark" ? (
            <Ionicons
              name="moon"
              size={25}
              color={theme.text}
              selectable={undefined}
              style={{ width: 25 }}
            />
          ) : (
            <Ionicons
              name="sunny"
              size={25}
              color={theme.text}
              selectable={undefined}
              style={{ width: 25 }}
            />
          )}
        </Pressable>
      </View>
    </View>
  );
};

export default HeaderItem;
