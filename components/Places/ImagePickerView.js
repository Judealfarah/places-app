import { Button, Image, View, StyleSheet, Alert, Text } from "react-native";
import {
  useCameraPermissions,
  launchCameraAsync,
  PermissionStatus,
} from "expo-image-picker";
import { useState } from "react";
import { Colors } from "../../constants/colors";
import OutlinedButton from "../../ui/OutlinedButton";

function ImagePickerView({ onTakeImage }) {
  const [cameraPermissionStatus, requestPermission] = useCameraPermissions();
  const [imageUri, setImageUri] = useState();

  async function verifyPermissions() {
    if (cameraPermissionStatus.status === PermissionStatus.UNDETERMINED) {
      const response = await requestPermission();
      return response.granted;
    }

    if (cameraPermissionStatus.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Permission Denied!",
        "You need to grant camera permission to use this feature."
      );
      return false;
    }
    return true;
  }

  async function takeImageHandler() {
    const permissionGranted = await verifyPermissions();
    if (!permissionGranted) return;
    const result = await launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      onTakeImage(result.assets[0].uri);
    }
  }

  let imagePreview = <Text>No image picked yet</Text>;

  if (imageUri) {
    imagePreview = <Image style={styles.image} source={{ uri: imageUri }} />;
  }

  return (
    <View>
      <View style={styles.imageContainer}>{imagePreview}</View>
      <OutlinedButton icon="camera" onPress={takeImageHandler}>
        Take Image
      </OutlinedButton>
    </View>
  );
}

export default ImagePickerView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
