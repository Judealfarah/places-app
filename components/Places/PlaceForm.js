import { useState } from "react";
import { ScrollView, Text, TextInput, View, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";
import ImagePickerView from "./ImagePickerView";
import PrimaryButton from "../../ui/PrimaryButton";
import LocationPicker from "./LocationPicker";
import { Place } from "../../models/places";

function PlaceForm({ onCreatePlace }) {
  const [enteredTitle, setEnteredTitle] = useState("");
  const [placeAddress, setPlaceAddress] = useState("");
  const [imageUri, setImageUri] = useState("");

  function takeImageHandler(imageUri) {
    setImageUri(imageUri);
  }

  function changeTitleHandler(enteredText) {
    setEnteredTitle(enteredText);
  }

  function setAddressHandler(location) {
    setPlaceAddress(location);
  }

  function savePlaceHandler() {
    const place = new Place(enteredTitle, imageUri, placeAddress);
    console.log(place);
    onCreatePlace(place);
  }

  return (
    <ScrollView style={styles.form}>
      <View>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          onChangeText={changeTitleHandler}
          value={enteredTitle}
        />
      </View>
      <ImagePickerView onTakeImage={takeImageHandler} />
      <LocationPicker onGetLocation={setAddressHandler} />
      <PrimaryButton onPress={savePlaceHandler}>Add Place</PrimaryButton>
    </ScrollView>
  );
}

export default PlaceForm;

const styles = StyleSheet.create({
  form: {
    flex: 1,
    padding: 24,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 4,
    color: Colors.primary500,
    fontSize: 20,
  },
  input: {
    marginVertical: 8,
    paddingHorizontal: 4,
    paddingVertical: 8,
    fontSize: 16,
    borderBottomColor: Colors.primary700,
    borderBottomWidth: 2,
    backgroundColor: Colors.primary100,
  },
});
