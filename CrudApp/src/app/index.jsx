import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollArea}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      >
        <Text style={styles.text}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit
          reiciendis numquam recusandae doloribus nobis fugit rerum pariatur
          eius porro, sit voluptatem aperiam, cupiditate praesentium qui
          inventore officia at perspiciatis! Qui labore molestias cumque
          laudantium doloribus natus eius similique nemo? Dolorem dicta ipsum
          nobis, illo voluptatem perferendis dolorum obcaecati in eius dolor
          consectetur eum temporibus nulla non molestias, alias expedita modi
          odit. Repudiandae ea ullam facere vel assumenda? Optio quidem et iste
          dignissimos veniam dolore dolorum provident tenetur amet voluptatibus
          hic totam aliquid unde harum distinctio id, error nesciunt voluptatem
          non, doloribus est praesentium laborum incidunt suscipit. Maxime
          voluptates nam cupiditate assumenda impedit accusantium, natus
          veritatis odit sequi similique laboriosam ipsum. Dolorem cupiditate
          eum, blanditiis explicabo veniam ullam doloribus dolore fugiat unde
          earum consequuntur, nemo maiores maxime! Incidunt cupiditate a
          perferendis corrupti in ipsa sit officiis, cumque unde itaque. Natus
          est, voluptas quis reprehenderit, explicabo adipisci, cupiditate
          similique incidunt possimus totam dolorum excepturi. Qui labore fugit
          at dolorum quidem aspernatur iusto vero rem, repellat atque, eius
          eaque. Aspernatur vitae, suscipit voluptates dolorem dignissimos harum
          hic sed culpa quasi, quae veniam dolore repellendus magnam minus autem
          animi ducimus, itaque aperiam accusantium. Ut deleniti cupiditate
          placeat odit aspernatur, est non atque, dignissimos excepturi delectus
          dolores omnis rerum veniam. Pariatur nostrum debitis architecto
          eligendi, vero voluptas totam officiis nisi fugiat quam minus aperiam
          quasi dolore porro suscipit, iure sequi, ea magnam consequatur.
          Obcaecati culpa minus numquam officiis velit ullam in distinctio.
          Possimus inventore in ipsum molestias non, veritatis nulla sunt
          laboriosam nisi perspiciatis harum quaerat. Consequuntur architecto
          nobis odio incidunt impedit vel facere laudantium illo possimus
          suscipit error est tenetur ab, sunt quisquam cumque molestiae soluta
          hic corrupti voluptatum dolor ex mollitia. Unde quas sit nostrum,
          libero, iure quasi rem id aliquid ipsum ex totam voluptas doloremque
          ratione harum deleniti quaerat similique magnam modi?
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDD0",
    // paddingHorizontal: 20,
  },
  scrollArea: {
    backgroundColor: "#F2F2F2",
    borderRadius: 20,
    // padding: 16,
  },
  text: {
    fontSize: 20,
  },
});
