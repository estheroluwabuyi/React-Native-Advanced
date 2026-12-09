import { View, Text, TextInput, Pressable } from "react-native";

const HeaderItem = ({ input, setInput, addTodo }) => {
  return (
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
          backgroundColor: "#202124",
          flex: 3,
          color: "#f7f9fc",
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
          backgroundColor: "#6C8EF5",
          flex: 1,
          borderRadius: 8,
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={addTodo}
      >
        <Text style={{ color: "#f7f9fc", fontSize: 18, fontWeight: 500 }}>
          Add
        </Text>
      </Pressable>
    </View>
  );
};

export default HeaderItem;
