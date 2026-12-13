import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { fournisseurs, getStatutFournisseur } from "@/data/fournisseurs";

export default function Fournisseurs() {

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titre}>
        Fournisseurs
      </Text>

      {fournisseurs.map(f => (
        <Pressable
          key={f.code}
          onPress={() => router.push({
            pathname: "/fournisseur-details", params: { code: f.code }
          })}
          style={styles.carte}
        >
          <Text style={styles.nom}>{f.nom}</Text>
          <Text>{f.categorie} — {f.ville}</Text>
          <Text>Marques : {f.marques.join(", ")}</Text>
          <Text>Statut : {getStatutFournisseur(f)}</Text>
        </Pressable>
      ))}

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

  nom: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8
  }

});
