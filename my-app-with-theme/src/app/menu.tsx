import { View, Text, Appearance, FlatList, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@/constants/theme";
import { MENU_ITEMS } from "@/constants/MenuItems";
import MENU_IMAGES from "@/constants/MenuImages";

const MenuScreen = () => {
  const colorScheme = Appearance.getColorScheme();
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  // const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;

  return (
    <SafeAreaView className="flex-1" edges={["bottom"]}>
      <FlatList
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 10,
          paddingBottom: 20,
          paddingHorizontal: 12,
        }}
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
          <View>
            <View>
              <Text>{item.title}</Text>
              <Text>{item.description}</Text>
            </View>
            <Image
              source={MENU_IMAGES[item.id]}
              className="w-full h-48"
              resizeMode="cover"
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default MenuScreen;
