import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Pokemon {
  name: string;
  image: string;
  id: number;
  types: string[];
}
export default function Index() {

  const router = useRouter();

  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151"
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (poke: any) => {
          const res = await fetch(poke.url);
          const details = await res.json();
          return {
            id: details.id,
            name: poke.name,
            image: details.sprites.other["official-artwork"].front_default,
            types: details.types.map((t: any) => t.type.name),
          };
        })
      );
      setPokemon(detailedPokemons);
    } catch (error) {
      console.error("Error fetching Pokémon data:", error);
    }
  }
  const filtered = pokemon.filter((p) => {
    return p.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    
    <ScrollView style={styles.container}>
      <Text style={styles.title}>PokeLord</Text>
      <Text style={styles.subtitle}>
        Search for a Pokémon by name.
      </Text>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Pokémon name"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={{ color: "#fff" }}>🔍︎</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {filtered.map((poke) => (
          <View
            key={poke.id}
            style={[
              styles.card,
              { backgroundColor: getTypeColor(poke.types[0]) },
            ]}
            onTouchEnd={() => router.push({
              pathname: "/PokemonDetail",
              params: { id: poke.id.toString()  }
            })}
          >
            <Image source={{ uri: poke.image }} style={styles.image} />
            <Text style={styles.name}>
              {poke.name.charAt(0).toUpperCase() + poke.name.slice(1)}
            </Text>
            <Text style={styles.number}>
              {poke.id.toString().padStart(3, "0")}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function getTypeColor(type: string) {
  const colors: any = {
    grass: "#D6EFC7",
    fire: "#FDDAC5",
    water: "#CBE4F9",
    bug: "#E1EFC1",
    normal: "#EDEDED",
    poison: "#E4C1F9",
    electric: "#F9F7C9",
    ground: "#EBDCCB",
    fairy: "#F9CCE1",
    fighting: "#F6C6C6",
    default: "#E6E6E6",
  };
  return colors[type] || colors.default;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFBEB',
    padding: 20,
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: '#9B8AFB',
    fontFamily: 'montserrat',
    marginBottom: 5,
    marginTop: 5,
  },
  subtitle: {
    color: '#555',
    fontSize: 14,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius:10,
    paddingHorizontal: 15,
    height: 45,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    boxShadow: "#9B8AFBbd 3px 2px 0px 0px",
  },
  filterBtn: {
    backgroundColor: '#9B8AFB',
    padding: 10,
    marginLeft: 10,
    borderRadius: 8,
    boxShadow: "#9B8AFBbd 3px 2px 0px 0px",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    borderRadius: 15,
    padding: 35,
    marginBottom: 15,
    alignItems: "center",
    boxShadow: "#000000bd 4px 4px 0px 0px",
  },
  image: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 5,
    color: '#2D2D2D',
  },
  number: {
    fontSize: 12,
    color: '#666',
  },
});
