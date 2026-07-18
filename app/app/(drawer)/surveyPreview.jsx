import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SurveyPreview() {
  const [submitted, setSubmitted] = useState(false);

  const survey = {
    site: "ABC Manufacturing Plant",
    client: "Reliance Industries",
    description:
      "Routine inspection of machinery and workplace safety.",
    priority: "High",
    contact: "+91 9876543210",
    location: "22.3039, 70.8022",
    notes:
      "Inspection completed successfully. No major issues found.",
    photo:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800",
  };

  function submitSurvey() {
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Survey Preview
      </Text>

      <Text style={styles.subtitle}>
        Review the survey before submission.
      </Text>

      {/* Photo */}

      <Image
        source={{ uri: survey.photo }}
        style={styles.image}
      />

      {/* Survey Details */}

      <View style={styles.card}>
        <InfoRow
          icon="business-outline"
          label="Site Name"
          value={survey.site}
        />

        <InfoRow
          icon="person-outline"
          label="Client"
          value={survey.client}
        />

        <InfoRow
          icon="flag-outline"
          label="Priority"
          value={survey.priority}
        />

        <InfoRow
          icon="call-outline"
          label="Contact"
          value={survey.contact}
        />

        <InfoRow
          icon="location-outline"
          label="Location"
          value={survey.location}
        />
      </View>

      {/* Description */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Description
        </Text>

        <Text style={styles.text}>
          {survey.description}
        </Text>
      </View>

      {/* Notes */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Notes
        </Text>

        <Text style={styles.text}>
          {survey.notes}
        </Text>
      </View>

      {submitted && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            ✓ Survey submitted successfully.
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.editButton}
      >
        <Ionicons
          name="create-outline"
          size={20}
          color="#6F4E37"
        />

        <Text style={styles.editText}>
          Edit Survey
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.submitButton}
        onPress={submitSurvey}
      >
        <Ionicons
          name="checkmark-circle-outline"
          size={20}
          color="#fff"
        />

        <Text style={styles.buttonText}>
          Submit Survey
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons
        name={icon}
        size={20}
        color="#6F4E37"
      />

      <View style={{ marginLeft: 15, flex: 1 }}>
        <Text style={styles.label}>
          {label}
        </Text>

        <Text style={styles.value}>
          {value}
        </Text>
      </View>
    </View>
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

  image: {
    width: "100%",
    height: 230,
    borderRadius: 18,
    marginBottom: 18,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 18,
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: "row",
    marginBottom: 18,
  },

  label: {
    color: "#777",
    fontSize: 13,
  },

  value: {
    marginTop: 4,
    color: "#2D2D2D",
    fontWeight: "600",
    fontSize: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 10,
  },

  text: {
    color: "#555",
    lineHeight: 24,
    fontSize: 15,
  },

  successBox: {
    backgroundColor: "#EEF6EC",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#6B8E5A",
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 18,
  },

  successText: {
    color: "#4F6E3E",
    fontWeight: "600",
    fontSize: 15,
  },

  editButton: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#6F4E37",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 15,
  },

  editText: {
    marginLeft: 10,
    color: "#6F4E37",
    fontWeight: "600",
    fontSize: 15,
  },

  submitButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  buttonText: {
    marginLeft: 10,
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});