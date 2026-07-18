import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import * as Contacts from "expo-contacts";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    setLoading(true);

    const { status } = await Contacts.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission Required");
      setLoading(false);
      return;
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers],
    });

    setContacts(data);
    setFiltered(data);

    setLoading(false);
    setRefreshing(false);
  }

  function searchContacts(text) {
    setSearch(text);

    const result = contacts.filter((item) =>
      item.name?.toLowerCase().includes(text.toLowerCase())
    );

    setFiltered(result);
  }

  async function copyNumber(number) {
    if (!number) {
      Alert.alert("No Number Available");
      return;
    }

    await Clipboard.setStringAsync(number);

    Alert.alert("Copied", "Phone number copied successfully.");
  }

  function renderItem({ item }) {
    const phone =
      item.phoneNumbers?.length > 0
        ? item.phoneNumbers[0].number
        : null;

    return (
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.name
              ? item.name.charAt(0).toUpperCase()
              : "?"}
          </Text>
        </View>

        <View style={styles.info}>
          <Text numberOfLines={1} style={styles.name}>
            {item.name}
          </Text>

          <Text numberOfLines={1} style={styles.phone}>
            {phone || "No Number"}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.copyButton}
          onPress={() => copyNumber(phone)}
        >
          <Ionicons
            name="copy-outline"
            size={18}
            color="white"
          />
        </TouchableOpacity>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#6F4E37"
        />

        <Text style={{ marginTop: 15 }}>
          Loading Contacts...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.heading}>
        Contacts
      </Text>

      <Text style={styles.subHeading}>
        {filtered.length} Contacts Available
      </Text>

      <View style={styles.searchBox}>
        <Ionicons
          name="search"
          size={18}
          color="#888"
        />

        <TextInput
          style={styles.input}
          placeholder="Search contact..."
          value={search}
          onChangeText={searchContacts}
        />
      </View>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="people-outline"
            size={80}
            color="#bbb"
          />

          <Text style={styles.emptyText}>
            No Contacts Found
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                loadContacts();
              }}
              colors={["#6F4E37"]}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
    paddingHorizontal: 18,
    paddingTop: 50,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D2D2D",
  },

  subHeading: {
    marginTop: 5,
    color: "#777",
    marginBottom: 20,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E6DDD4",
    paddingHorizontal: 15,
    marginBottom: 20,
    height: 52,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ECE5DD",
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "white",
    fontWeight: "700",
    fontSize: 20,
  },

  info: {
    flex: 1,
    marginLeft: 15,
    marginRight: 10,
  },

  name: {
    fontSize: 17,
    fontWeight: "600",
    color: "#2D2D2D",
  },

  phone: {
    marginTop: 4,
    color: "#777",
  },

  copyButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    marginTop: 15,
    fontSize: 18,
    color: "#777",
  },
});