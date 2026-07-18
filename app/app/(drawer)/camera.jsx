import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CameraScreen() {
  const cameraRef = useRef(null);

  const [permission, requestPermission] =
    useCameraPermissions();

  const [photo, setPhoto] = useState(null);
  const [captureTime, setCaptureTime] =
    useState("");

  const [loading, setLoading] = useState(true);

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#6F4E37"
        />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionContainer}>
        <Ionicons
          name="camera-outline"
          size={80}
          color="#6F4E37"
        />

        <Text style={styles.permissionTitle}>
          Camera Permission
        </Text>

        <Text style={styles.permissionSubtitle}>
          Allow camera access to capture
          survey images.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>
            Grant Permission
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  async function takePicture() {
    if (!cameraRef.current) return;

    try {
      const picture =
        await cameraRef.current.takePictureAsync({
          quality: 0.8,
        });

      setPhoto(picture.uri);

      setCaptureTime(
        new Date().toLocaleString()
      );
    } catch (err) {
      Alert.alert(
        "Error",
        "Unable to capture photo."
      );
    }
  }

  function deletePhoto() {
    Alert.alert(
      "Delete Photo",
      "Are you sure you want to delete this photo?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setPhoto(null);
            setCaptureTime("");
          },
        },
      ]
    );
  }

  if (photo) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.previewContent
          }
        >
          <Text style={styles.title}>
            Survey Photo
          </Text>

          <Text style={styles.subtitle}>
            Review the captured image.
          </Text>

          <Image
            source={{ uri: photo }}
            style={styles.previewImage}
          />

          <View style={styles.card}>
            <View style={styles.infoRow}>
              <Ionicons
                name="time-outline"
                size={20}
                color="#6F4E37"
              />

              <Text style={styles.infoTitle}>
                Capture Time
              </Text>
            </View>

            <Text style={styles.infoValue}>
              {captureTime}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setPhoto(null)}
          >
            <Ionicons
              name="camera-outline"
              size={20}
              color="#fff"
            />

            <Text style={styles.buttonText}>
              Retake Photo
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={deletePhoto}
          >
            <Ionicons
              name="trash-outline"
              size={20}
              color="#fff"
            />

            <Text style={styles.buttonText}>
              Delete Photo
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Camera
        </Text>

        <Text style={styles.subtitle}>
          Capture a survey image.
        </Text>
      </View>

      <View style={styles.cameraContainer}>
        {loading && (
          <View style={styles.loader}>
            <ActivityIndicator
              color="#fff"
              size="large"
            />

            <Text style={styles.loaderText}>
              Opening Camera...
            </Text>
          </View>
        )}

        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
          onCameraReady={() =>
            setLoading(false)
          }
        />
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.captureButton}
          onPress={takePicture}
        >
          <View
            style={styles.captureInner}
          />
        </TouchableOpacity>

        <Text style={styles.captureLabel}>
          Tap to Capture
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F7F5F2",
  },

  permissionContainer: {
    flex: 1,
    backgroundColor: "#F7F5F2",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  permissionTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2D2D2D",
    marginTop: 20,
  },

  permissionSubtitle: {
    marginTop: 10,
    textAlign: "center",
    color: "#777",
    fontSize: 15,
    marginBottom: 35,
    lineHeight: 22,
  },

  header: {
    paddingHorizontal: 18,
    paddingTop: 50,
    paddingBottom: 18,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D2D2D",
  },

  subtitle: {
    fontSize: 15,
    color: "#777",
    marginTop: 5,
  },

  cameraContainer: {
    flex: 1,
    marginHorizontal: 18,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8DED5",
    backgroundColor: "#000",
  },

  camera: {
    flex: 1,
  },

  loader: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  loaderText: {
    color: "#fff",
    marginTop: 12,
    fontSize: 15,
  },

  bottomSection: {
    paddingVertical: 25,
    alignItems: "center",
  },

  captureButton: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#fff",
    borderWidth: 5,
    borderColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#6F4E37",
  },

  captureLabel: {
    marginTop: 12,
    color: "#777",
    fontSize: 15,
  },

  previewContent: {
    paddingHorizontal: 18,
    paddingTop: 50,
    paddingBottom: 40,
  },

  previewImage: {
    width: "100%",
    aspectRatio: 3 / 4,
    borderRadius: 20,
    marginTop: 18,
    backgroundColor: "#DDD",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8DED5",
    padding: 18,
    marginTop: 20,
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  infoTitle: {
    marginLeft: 10,
    color: "#777",
    fontSize: 14,
    fontWeight: "600",
  },

  infoValue: {
    marginTop: 12,
    color: "#2D2D2D",
    fontSize: 15,
    fontWeight: "600",
  },

  primaryButton: {
    height: 52,
    backgroundColor: "#6F4E37",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 15,
  },

  deleteButton: {
    height: 52,
    backgroundColor: "#B85450",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
    marginLeft: 10,
  },
});