import {
  View,
  Text,
  Appearance,
  Platform,
  SafeAreaView,
  ScrollView,
  FlatList,
  Image,
} from "react-native";
import { Colors } from "@/constants/theme";

const MenuScreen = () => {
  const colorScheme = Appearance.getColorScheme();
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;

  return (
    <Container>
      <FlatList
        data={[]}
        renderItem={({ item }) => (
          <View>
            <Text></Text>
            <Image />
          </View>
        )}
      />
    </Container>
  );
};

export default MenuScreen;
