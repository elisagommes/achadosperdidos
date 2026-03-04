import React from "react";
import { FlatList, Text, View, StyleSheet, TouchableOpacity } from "react-native";


// export default function Index() {
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >

//     </View >
//   );
// }

const DATA = [
  {
    id: "1",
    emoji: "🎒",
    title: "Mochila Preta Adidas",
    location: "Quadra de esportes - ADM",

  },

  {
    id: "2",
    emoji: "🔑",
    title: "Chaveiro com chaves",
    location: "Biblioteca - Encontrado",


  },
  {
    id: "3",
    emoji: "🎧",
    title: "Fone de ouvido JBL",
    location: "Sala 12 - Meca",


  },
]


export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Achados {""}&{" "}
        <Text style={{ color: "#E74C3C" }}>Perdidos</Text>
      </Text>

      <Text style={styles.subHeader}>
        SENAI - Ricardo Lerner - 12 itens ativos
      </Text>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={(({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.emoji}>🎒</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.location}>{item.location}</Text>
            </View>
            


          </TouchableOpacity>
        ))}

        contentContainerStyle={{ marginTop: 20 }}
      />
    </View>

  );
  ;
}






const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  header: {
    fontSize: 32,
    fontWeight: "bold",
  },

  subHeader: {
    marginTop: 5,
    color: "#777"
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,

  },

  emoji: {
    fontSize: 28,
    marginRight: 15,

  },
  title: {
    fontSize: 16,
    fontWeight: "600",

  },

  location: {
    fontSize: 13,
    color: "#777",
    marginTop: 4,
  },



})
