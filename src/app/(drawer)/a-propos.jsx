import { ScrollView, StyleSheet, Text, View } from "react-native";
import { articles } from "../../data/articles";
import { clients } from "../../data/client";
import { fournisseurs } from "../../data/fournisseurs";

export default function APropos() {

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titre}>
        Catalogue EMSI
      </Text>

      <View style={styles.carte}>
        <Text style={styles.section}>{"L'application"}</Text>
        <Text>
          Consultez les articles du catalogue, suivez le crédit des clients
          et l&apos;état des fournisseurs.
        </Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.section}>Contenu</Text>
        <Text>Articles : {articles.length}</Text>
        <Text>Clients : {clients.length}</Text>
        <Text>Fournisseurs : {fournisseurs.length}</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.section}>Version</Text>
        <Text>1.0.0</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
    padding: 15
  },

  titre: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20
  },

  carte: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10
  },

  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8
  }

});
