import { Alert, View, StyleSheet, Text } from "react-native";
import {
  getCurrentPositionAsync,
  useForegroundPermissions,
  PermissionStatus,
  reverseGeocodeAsync,
} from "expo-location";

import { Colors } from "../../constants/colors";
import OutlinedButton from "../../ui/OutlinedButton";
import { useState } from "react";

function LocationPicker({ onGetLocation }) {
  const [locationPermissionInformation, requestPermission] =
    useForegroundPermissions();
  const [address, setAddress] = useState("");

  async function verifyPermissions() {
    if (
      locationPermissionInformation.status === PermissionStatus.UNDETERMINED
    ) {
      const permissionResponse = await requestPermission();

      return permissionResponse.granted;
    }

    if (locationPermissionInformation.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Insufficient Permissions!",
        "You need to grant location permissions to use this app."
      );
      return false;
    }

    return true;
  }

  async function getLocationHandler() {
    const hasPermission = await verifyPermissions();

    if (!hasPermission) {
      return;
    }

    const location = await getCurrentPositionAsync();
    const { latitude, longitude } = location.coords;
    const [addressObj] = await reverseGeocodeAsync({
      latitude,
      longitude,
    });

    const loc = `${addressObj.street ? addressObj.name + ", " : ""}${
      addressObj.postalCode ? addressObj.postalCode + " " : ""
    }${addressObj.city ? addressObj.city + ", " : ""}${
      addressObj.country || ""
    }`;
    setAddress(loc);
    onGetLocation(loc);
  }

  return (
    <View>
      <View style={styles.mapPreview}>
        <Text>{address}</Text>
      </View>
      <OutlinedButton icon="location" onPress={getLocationHandler}>
        Locate User
      </OutlinedButton>
    </View>
  );
}

export default LocationPicker;

const styles = StyleSheet.create({
  mapPreview: {
    width: "100%",
    height: 50,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
