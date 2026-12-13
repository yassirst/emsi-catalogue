import { router, useLocalSearchParams } from "expo-router";
import { Button, ScrollView, StyleSheet, Text } from "react-native";
import { articles } from "../data/articles";
import {
  fournisseurs,
  getArticlesFournisseur,
  getStatutFournisseur
} from "../data/fournisseurs";

export default function FournisseurDetails() {

  // 1. Récupérer le code du fournisseur
  const { code } = useLocalSearchParams();

  // 2. Rechercher le fournisseur
  const fournisseur = fournisseurs.find(f => f.code === code);

  // Si le fournisseur n'existe pas
  if (!fournisseur) {
    return <Text>Fournisseur introuvable</Text>;
  }

  // 3. Articles fournis
  const articlesFournis: typeof articles = getArticlesFournisseur(fournisseur, articles);

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titre}>
        {fournisseur.nom}
      </Text>

      <Text>Code : {fournisseur.code}</Text>
      <Text>Catégorie : {fournisseur.categorie}</Text>
      <Text>ICE : {fournisseur.ice}</Text>
      <Text>Contact : {fournisseur.contact}</Text>
      <Text>Téléphone : {fournisseur.telephone}</Text>
      <Text>Email : {fournisseur.email}</Text>
      <Text>Adresse : {fournisseur.adresse}, {fournisseur.ville}</Text>

      <Text style={styles.section}>Conditions</Text>
      <Text>Délai de livraison : {fournisseur.delaiLivraison} jours</Text>
      <Text>Paiement : {fournisseur.modePaiement}</Text>
      <Text>Délai de paiement : {fournisseur.delaiPaiement} jours</Text>
      <Text>Note : {fournisseur.note} / 5</Text>

      <Text style={styles.etat}>
        Statut : {getStatutFournisseur(fournisseur)}
      </Text>

      <Text style={styles.section}>
        Articles fournis ({articlesFournis.length})
      </Text>
      {articlesFournis.length === 0 && <Text>Aucun article au catalogue</Text>}
      {articlesFournis.map(a => (
        <Text key={a.code}>• {a.nom} — {a.prixHT} MAD HT</Text>
      ))}

      <Button
        title="Retour aux fournisseurs"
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
