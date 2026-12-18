import { useContext } from "react";
import Checkbox from "expo-checkbox";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { ThemeContext } from "../../../context/ThemeContext";
import { useRouter } from "expo-router";

const RenderItem = ({ item, onDelete, onToggle }) => {
  const { theme } = useContext(ThemeContext);
  const router = useRouter();

  const handlePress = (id) => {
    router.push(`/todos/${id}`);
  };

  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",

          gap: 20,
        }}
      >
        <Checkbox
          value={item.completed}
          onValueChange={() => onToggle(item.id)}
          color="#6C8EF5"
        />

        <View style={{ position: "relative", justifyContent: "center" }}>
          <Pressable
            onPress={() => handlePress(item.id)}
            //   onLongPress={() => handlePress(item.id)}
          >
            <Text
              style={[
                styles.text,
                { color: theme.text },
                item.completed && { textDecorationLine: "line-through" },
              ]}
            >
              {item.title}
            </Text>
          </Pressable>
        </View>
      </View>

      <Pressable
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: theme.delete,
          justifyContent: "center",
          alignItems: "center",
          borderWidth: 2,
          borderColor: "#666666",
        }}
        onPress={() => onDelete(item.id)}
      >
        <Ionicons name="trash" size={20} color={theme.background} />
      </Pressable>
    </View>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    fontFamily: "Inter",
    width: 200,
  },
});

{
  /* {item.completed && (
                  <View
                    style={{
                      position: "absolute",
                      height: 2,
                      backgroundColor: "#F87171",
                      width: "100%",
                    }}
                  />
                )} */
}
