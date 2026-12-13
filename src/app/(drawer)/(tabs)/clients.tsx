import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { clients, getEtatCredit } from "@/data/client";

export default function Clients() {

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titre}>
        Clients
      </Text>

      {clients.map(c => (
        <Pressable
          key={c.code}
          onPress={() => router.push({
            pathname: "/client-details", params: { code: c.code }
          })}
          style={styles.carte}
        >
          <Text style={styles.nom}>{c.nom}</Text>
          <Text>{c.type} — {c.ville}</Text>
          <Text>Crédit : {getEtatCredit(c)}</Text>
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
