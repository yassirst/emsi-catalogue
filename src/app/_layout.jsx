import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider, useAuth } from "../context/AuthContext";
// Navigation principale : choisit les écrans selon que l'utilisateur est connecté ou non
function RootNavigator() {
  const { user } = useAuth();
  const estConnecte = user !== null;
  const estAdmin = user?.role === "admin";

  return (
    <Stack>
      {/* Écrans accessibles UNIQUEMENT si connecté */}
      <Stack.Protected guard={estConnecte}>
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen name="details" options={{ title: "Détails article" }} />
        <Stack.Screen name="fournisseur-details" options={{ title: "Détail fournisseur" }} />
        <Stack.Screen name="explore" />
        <Stack.Screen name="panier" options={{ title: "Mon panier" }} />

        {/* Exercice 4 : les clients sont réservés aux administrateurs */}
        <Stack.Protected guard={estAdmin}>
          <Stack.Screen name="client-details" options={{ title: "Détail client" }} />
        </Stack.Protected>
      </Stack.Protected>

      {/* Écran accessible UNIQUEMENT si NON connecté */}
      <Stack.Protected guard={!estConnecte}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

// Le Provider entoure TOUTE l'application
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
