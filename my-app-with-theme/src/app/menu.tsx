import { View, Text, Appearance, FlatList, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@/constants/theme";
import { MENU_ITEMS } from "@/constants/MenuItems";
import MENU_IMAGES from "@/constants/MenuImages";

const MenuScreen = () => {
  const colorScheme = Appearance.getColorScheme();
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  // const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;
  const separatorComp = (
    <View
      className={`h-1 rounded-full ${colorScheme === "dark" ? "bg-[#d9b48f]" : "bg-[#975f38]"} w-[50%] max-w-[300px] mx-auto  justify-center items-center`}
    />
  );

  // const headerComp = <Text style={{ color: theme.text }}>Top of List</Text>;
  const footerComp = (
    <Text style={{ color: theme.text }} className="mt-5 mx-auto">
      Bottom of Menu
    </Text>
  );

  return (
    <SafeAreaView className="flex-1" edges={["bottom"]}>
      <FlatList
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 10,
          paddingBottom: 20,
          paddingHorizontal: 12,
          backgroundColor: theme.background,
        }}
        ItemSeparatorComponent={separatorComp}
        // ListHeaderComponent={headerComp}
        ListFooterComponent={footerComp}
        ListEmptyComponent={
          <Text
            style={{ color: theme.text }}
            className="text-[11rem] font-extrabold uppercase"
          >
            No Items!
          </Text>
        }
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
          // <View
          //   className={`flex-row w-full max-w-[600px] h-[100px] mb-10 border rounded-2xl overflow-hidden mx-auto ${colorScheme === "dark" ? "border-[#d9b48f]" : "border-[#975f38]"}`}
          // >
          //   <View className="mb-[1rem] w-[65%] p-5 ">
          //     <Text
          //       style={{ color: theme.text }}
          //       className="text-[18px] underline font-bold"
          //     >
          //       {item.title}
          //     </Text>
          //     <Text style={{ color: theme.text }}>{item.description}</Text>
          //   </View>
          //   <Image
          //     source={MENU_IMAGES[item.id]}
          //     className="w-[40%] h-[100px] "
          //   />
          // </View>
          <View
            className={`flex-row w-full max-w-[600px] h-[100px] mb-10 border rounded-2xl overflow-hidden mx-auto ${
              colorScheme === "dark" ? "border-[#d9b48f]" : "border-[#975f38]"
            }`}
          >
            <View className="flex-1 min-w-0 p-5">
              <Text
                style={{ color: theme.text }}
                className="text-[18px] underline font-bold"
              >
                {item.title}
              </Text>

              <Text style={{ color: theme.text }}>{item.description}</Text>
            </View>

            <Image
              source={MENU_IMAGES[item.id]}
              className="w-[40%] h-full shrink-0"
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default MenuScreen;
