import {
  View,
  Text,
  Pressable,
  Linking,
  ScrollView,
  useColorScheme,
} from "react-native";
import { Colors } from "@/constants/theme";

const Contact = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;

  const phoneNumber = "+2348012345678";
  const email = "hello@thedailybrew.com";
  const website = "https://example.com";

  const handleCall = () => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleText = () => {
    Linking.openURL(`sms:${phoneNumber}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${email}`);
  };

  const handleWebsite = () => {
    Linking.openURL(website);
  };

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text
        className="text-sm font-semibold tracking-widest"
        style={{ color: theme.accentSecondary }}
      >
        WE'D LOVE TO HEAR FROM YOU
      </Text>
      <Text className="mt-3 text-4xl font-bold" style={{ color: theme.text }}>
        Let's talk{"\n"}over coffee. ☕
      </Text>
      <Text
        className="mt-3 text-base leading-6"
        style={{ color: theme.textSecondary }}
      >
        Have a question, feedback, or just want to say hello? We're always happy
        to hear from you.
      </Text>
      \
      <View
        className="mt-8 rounded-3xl p-5"
        style={{ backgroundColor: theme.backgroundElement }}
      >
        <Text className="text-xl font-bold" style={{ color: theme.text }}>
          Get in touch
        </Text>

        <View className="mt-6">
          <Text className="text-sm" style={{ color: theme.textSecondary }}>
            GIVE US A CALL
          </Text>

          <Pressable onPress={handleCall} className="mt-2">
            <Text
              className="text-lg font-semibold"
              style={{ color: theme.accent }}
            >
              {phoneNumber}
            </Text>
          </Pressable>

          <Text className="mt-1 text-sm" style={{ color: theme.textSecondary }}>
            We'd be happy to help!
          </Text>
        </View>

        <View className="my-5 h-px" style={{ backgroundColor: theme.border }} />

        <View>
          <Text className="text-sm" style={{ color: theme.textSecondary }}>
            PREFER TEXTING?
          </Text>

          <Pressable
            onPress={handleText}
            className="mt-3 items-center rounded-xl py-4"
            style={{ backgroundColor: theme.accent }}
          >
            <Text
              className="font-semibold"
              style={{
                color: colorScheme === "dark" ? "#1a120d" : "#ffffff",
              }}
            >
              Send us a message
            </Text>
          </Pressable>
        </View>

        <View className="my-5 h-px" style={{ backgroundColor: theme.border }} />

        <View>
          <Text className="text-sm" style={{ color: theme.textSecondary }}>
            DROP US AN EMAIL
          </Text>

          <Pressable onPress={handleEmail} className="mt-2">
            <Text
              className="text-base font-semibold"
              style={{ color: theme.accent }}
            >
              {email}
            </Text>
          </Pressable>
        </View>
      </View>
      <View
        className="mt-5 rounded-3xl p-5"
        style={{ backgroundColor: theme.headerBackground }}
      >
        <Text className="text-xl font-bold" style={{ color: theme.text }}>
          ☕ When to find us
        </Text>

        <Text className="mt-2 text-sm" style={{ color: theme.textSecondary }}>
          Fresh coffee tastes better when you know we're open.
        </Text>

        <View className="mt-5 gap-4">
          <View className="flex-row justify-between">
            <Text style={{ color: theme.text }}>Monday - Friday</Text>
            <Text style={{ color: theme.text, fontWeight: "600" }}>
              8 AM - 8 PM
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text style={{ color: theme.text }}>Saturday</Text>
            <Text style={{ color: theme.text, fontWeight: "600" }}>
              9 AM - 9 PM
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text style={{ color: theme.text }}>Sunday</Text>
            <Text style={{ color: theme.text, fontWeight: "600" }}>
              10 AM - 6 PM
            </Text>
          </View>
        </View>
      </View>
      <View
        className="mt-5 items-center rounded-3xl p-6"
        style={{ backgroundColor: theme.backgroundElement }}
      >
        <Text className="text-3xl">🤎</Text>

        <Text className="mt-3 text-xl font-bold" style={{ color: theme.text }}>
          The Daily Brew
        </Text>

        <Text
          className="mt-2 text-center text-sm leading-6"
          style={{ color: theme.textSecondary }}
        >
          Good coffee, good people, and good moments. That's what we're all
          about.
        </Text>

        <Pressable onPress={handleWebsite} className="mt-4">
          <Text
            className="font-semibold underline"
            style={{ color: theme.accent }}
          >
            Visit our website →
          </Text>
        </Pressable>
      </View>
      <Text
        className="mt-8 text-center text-xs"
        style={{ color: theme.textSecondary }}
      >
        Made with love and a little caffeine. © 2026
      </Text>
    </ScrollView>
  );
};

export default Contact;
