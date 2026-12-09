import { View, Text, TextInput, Pressable } from "react-native";

const HeaderItem = ({ input, setInput, addTodo }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        gap: 8,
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
        // onChangeText={(text) => setInput(text)}
        onChangeText={setInput}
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
        // onPress={() => console.log(input)}
      >
        <Text style={{ color: "#f7f9fc", fontSize: 18, fontWeight: 500 }}>
          Add
        </Text>
      </Pressable>
    </View>
  );
};

export default HeaderItem;
