import { router, useLocalSearchParams } from "expo-router";
import { Button, ScrollView, StyleSheet, Text } from "react-native";
import {
  calculerCreditDisponible,
  calculerTauxUtilisation,
  clients,
  getEtatCredit
} from "../data/client";

export default function ClientDetails() {

  // 1. Récupérer le code du client
  const { code } = useLocalSearchParams();

  // 2. Rechercher le client
  const client = clients.find(c => c.code === code);

  // Si le client n'existe pas
  if (!client) {
    return <Text>Client introuvable</Text>;
  }

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titre}>
        {client.nom}
      </Text>

      <Text>Code : {client.code}</Text>
      <Text>Type : {client.type}</Text>
      <Text>Secteur : {client.secteur}</Text>
      {client.ice !== "" && <Text>ICE : {client.ice}</Text>}
      <Text>Contact : {client.contact}</Text>
      <Text>Téléphone : {client.telephone}</Text>
      <Text>Email : {client.email}</Text>
      <Text>Adresse : {client.adresse}, {client.ville}</Text>

      <Text style={styles.section}>Crédit</Text>
      <Text>Plafond : {client.plafondCredit} MAD</Text>
      <Text>Encours : {client.encours} MAD</Text>
      <Text>Disponible : {calculerCreditDisponible(client)} MAD</Text>
      <Text>Utilisation : {calculerTauxUtilisation(client)}%</Text>

      <Text style={styles.etat}>
        État : {getEtatCredit(client)}
      </Text>

      <Text style={styles.section}>Conditions</Text>
      <Text>Remise : {client.remise}%</Text>
      <Text>Paiement : {client.modePaiement}</Text>
      <Text>Délai : {client.delaiPaiement} jours</Text>

      <Button
        title="Retour aux clients"
        onPress={() => router.back()}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F3F6FA"
  },

  titre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },

  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 8
  },

  etat: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 10
  }

});
