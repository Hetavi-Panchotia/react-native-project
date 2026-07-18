import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Location from "expo-location";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";

export default function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getLocation();
  }, []);

  async function getLocation() {
    setLoading(true);
    setError("");

    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      setError("Location permission denied.");
      setLoading(false);
      return;
    }

    try {
      const currentLocation =
        await Location.getCurrentPositionAsync({
          accuracy:
            Location.Accuracy.High,
        });

      setLocation(currentLocation.coords);
    } catch (err) {
      setError("Unable to fetch location.");
    }

    setLoading(false);
  }

  async function copyLocation() {
    if (!location) return;

    await Clipboard.setStringAsync(
      `${location.latitude}, ${location.longitude}`
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2500);
  }

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#6F4E37"
        />
        <Text style={styles.loadingText}>
          Fetching Location...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 30,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Current Location
      </Text>

      <Text style={styles.subtitle}>
        View and manage your current GPS coordinates.
      </Text>

      {error ? (
        <View style={styles.errorCard}>
          <Ionicons
            name="alert-circle"
            size={26}
            color="#B85450"
          />

          <Text style={styles.errorText}>
            {error}
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.card}>
            <View style={styles.row}>
              <Ionicons
                name="location"
                size={22}
                color="#6F4E37"
              />

              <Text style={styles.label}>
                Latitude
              </Text>
            </View>

            <Text style={styles.value}>
              {location?.latitude.toFixed(6)}
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.row}>
              <Ionicons
                name="navigate"
                size={22}
                color="#6F4E37"
              />

              <Text style={styles.label}>
                Longitude
              </Text>
            </View>

            <Text style={styles.value}>
              {location?.longitude.toFixed(6)}
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.row}>
              <Ionicons
                name="radio"
                size={22}
                color="#6F4E37"
              />

              <Text style={styles.label}>
                Accuracy
              </Text>
            </View>

            <Text style={styles.value}>
              {location?.accuracy?.toFixed(2)} m
            </Text>
          </View>
        </>
      )}

      {copied && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            ✓ Location copied to clipboard.
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={getLocation}
      >
        <Ionicons
          name="refresh"
          size={20}
          color="#fff"
        />

        <Text style={styles.buttonText}>
          Refresh Location
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={copyLocation}
      >
        <Ionicons
          name="copy-outline"
          size={20}
          color="#6F4E37"
        />

        <Text style={styles.secondaryText}>
          Copy Current Location
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
    paddingHorizontal: 18,
    paddingTop: 55,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F7F5F2",
  },

  loadingText: {
    marginTop: 15,
    color: "#777",
    fontSize: 15,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D2D2D",
  },

  subtitle: {
    color: "#777",
    marginTop: 5,
    marginBottom: 25,
    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 18,
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  label: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#2D2D2D",
  },

  value: {
    fontSize: 18,
    color: "#6F4E37",
    fontWeight: "600",
  },

  button: {
    marginTop: 20,
    backgroundColor: "#6F4E37",
    height: 52,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "600",
    fontSize: 15,
  },

  secondaryButton: {
    marginTop: 15,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E8DED5",
    height: 52,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  secondaryText: {
    marginLeft: 8,
    color: "#6F4E37",
    fontWeight: "600",
    fontSize: 15,
  },

  successBox: {
    backgroundColor: "#EEF6EC",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#6B8E5A",
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 20,
  },

  successText: {
    color: "#4F6E3E",
    fontWeight: "600",
  },

  errorCard: {
    backgroundColor: "#FFF3F2",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#F2D2D0",
    padding: 18,
    alignItems: "center",
  },

  errorText: {
    color: "#B85450",
    marginTop: 10,
    fontSize: 15,
    textAlign: "center",
  },
});