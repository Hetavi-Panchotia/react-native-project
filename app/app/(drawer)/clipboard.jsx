import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";

export default function ClipboardScreen() {
  const surveyId = "SRV-2026-001";
  const contactNumber = "+91 9876543210";
  const location = "22.3039, 70.8022";

  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  async function copyText(text, label) {
    await Clipboard.setStringAsync(text);
    showMessage(`${label} copied successfully.`);
  }

  async function pasteClipboard() {
    const text = await Clipboard.getStringAsync();
    setNotes(text);
    showMessage("Clipboard pasted.");
  }

  async function clearClipboard() {
    await Clipboard.setStringAsync("");
    setNotes("");
    showMessage("Clipboard cleared.");
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Clipboard</Text>

      <Text style={styles.subtitle}>
        Copy and paste survey information.
      </Text>

      {/* Copy Section */}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Copy Data
        </Text>

        <TouchableOpacity
          style={styles.copyButton}
          onPress={() =>
            copyText(surveyId, "Survey ID")
          }
        >
          <Ionicons
            name="document-text-outline"
            size={20}
            color="#fff"
          />

          <Text style={styles.buttonText}>
            Copy Survey ID
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.copyButton}
          onPress={() =>
            copyText(
              contactNumber,
              "Contact Number"
            )
          }
        >
          <Ionicons
            name="call-outline"
            size={20}
            color="#fff"
          />

          <Text style={styles.buttonText}>
            Copy Contact Number
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.copyButton}
          onPress={() =>
            copyText(
              location,
              "Current Location"
            )
          }
        >
          <Ionicons
            name="location-outline"
            size={20}
            color="#fff"
          />

          <Text style={styles.buttonText}>
            Copy Current Location
          </Text>
        </TouchableOpacity>
      </View>

      {/* Paste Section */}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Notes
        </Text>

        <TextInput
          style={styles.input}
          multiline
          placeholder="Paste clipboard content here..."
          placeholderTextColor="#999"
          value={notes}
          onChangeText={setNotes}
        />

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={pasteClipboard}
        >
          <Ionicons
            name="clipboard-outline"
            size={20}
            color="#6F4E37"
          />

          <Text style={styles.secondaryText}>
            Paste Clipboard
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={clearClipboard}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color="#fff"
          />

          <Text style={styles.buttonText}>
            Clear Clipboard
          </Text>
        </TouchableOpacity>
      </View>

      {message !== "" && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            ✓ {message}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
  },

  content: {
    paddingTop: 55,
    paddingHorizontal: 18,
    paddingBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D2D2D",
  },

  subtitle: {
    marginTop: 5,
    marginBottom: 25,
    color: "#777",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 18,
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 18,
  },

  copyButton: {
    height: 50,
    backgroundColor: "#6F4E37",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 10,
  },

  input: {
    minHeight: 120,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E8DED5",
    backgroundColor: "#FCFBFA",
    padding: 15,
    textAlignVertical: "top",
    color: "#2D2D2D",
    fontSize: 15,
    marginBottom: 15,
  },

  secondaryButton: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#6F4E37",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 12,
  },

  secondaryText: {
    color: "#6F4E37",
    marginLeft: 10,
    fontWeight: "600",
    fontSize: 15,
  },

  deleteButton: {
    height: 50,
    borderRadius: 14,
    backgroundColor: "#B85450",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  successBox: {
    backgroundColor: "#EEF6EC",
    borderWidth: 1,
    borderColor: "#6B8E5A",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },

  successText: {
    color: "#4F6E3E",
    fontWeight: "600",
    fontSize: 15,
  },
});