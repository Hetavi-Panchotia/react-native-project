import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function NewSurvey() {
  const [siteName, setSiteName] = useState("");
  const [clientName, setClientName] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [success, setSuccess] = useState(false);

  const saveSurvey = () => {
    if (
      !siteName.trim() ||
      !clientName.trim() ||
      !description.trim() ||
      !priority
    ) {
      Alert.alert(
        "Incomplete Form",
        "Please fill all required fields."
      );
      return;
    }

    // Survey object
    const survey = {
      siteName,
      clientName,
      description,
      priority,
    };

    console.log(survey);

    // Show success message
    setSuccess(true);

    // Clear form
    setSiteName("");
    setClientName("");
    setDescription("");
    setPriority("");

    // Hide message after 3 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>New Survey</Text>

      <Text style={styles.subtitle}>
        Fill in the survey details below.
      </Text>

      {/* Survey Details */}

      <View style={styles.card}>
        <Text style={styles.label}>
          Site Name *
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter site name"
          placeholderTextColor="#999"
          value={siteName}
          onChangeText={setSiteName}
        />

        <Text style={styles.label}>
          Client Name *
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter client name"
          placeholderTextColor="#999"
          value={clientName}
          onChangeText={setClientName}
        />

        <Text style={styles.label}>
          Description *
        </Text>

        <TextInput
          style={styles.textArea}
          placeholder="Enter survey description..."
          placeholderTextColor="#999"
          multiline
          textAlignVertical="top"
          value={description}
          onChangeText={setDescription}
        />
      </View>

      {/* Priority */}

      <View style={styles.card}>
        <Text style={styles.label}>
          Priority *
        </Text>

        <View style={styles.priorityRow}>
          {["High", "Medium", "Low"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.priorityButton,
                priority === item &&
                  styles.prioritySelected,
              ]}
              onPress={() => setPriority(item)}
            >
              <Text
                style={[
                  styles.priorityText,
                  priority === item && {
                    color: "#fff",
                  },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Success Message */}

      {success && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            ✓ Survey created successfully.
          </Text>
        </View>
      )}

      {/* Submit */}

      <TouchableOpacity
        style={styles.button}
        onPress={saveSurvey}
      >
        <Text style={styles.buttonText}>
          Create Survey
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 55,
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
    fontSize: 15,
    color: "#777777",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 18,
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 8,
    marginTop: 8,
  },

  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E8DED5",
    backgroundColor: "#FCFBFA",
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#2D2D2D",
  },

  textArea: {
    minHeight: 120,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E8DED5",
    backgroundColor: "#FCFBFA",
    padding: 15,
    fontSize: 15,
    color: "#2D2D2D",
  },

  priorityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  priorityButton: {
    flex: 1,
    height: 48,
    marginHorizontal: 4,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3EEE9",
    borderWidth: 1,
    borderColor: "#E8DED5",
  },

  prioritySelected: {
    backgroundColor: "#6F4E37",
    borderColor: "#6F4E37",
  },

  priorityText: {
    color: "#6F4E37",
    fontWeight: "600",
    fontSize: 15,
  },

  successBox: {
    backgroundColor: "#EEF6EC",
    borderWidth: 1,
    borderColor: "#6B8E5A",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 18,
  },

  successText: {
    color: "#4F6E3E",
    fontSize: 15,
    fontWeight: "600",
  },

  button: {
    height: 54,
    borderRadius: 16,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});