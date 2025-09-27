import { useEffect, useState } from "react";
import PlacesList from "../components/Places/PlacesList";
import { useIsFocused } from "@react-navigation/native";
import { fetchPlaces } from "../util/database";

function AllPlaces({ route }) {
  const isFocuesd = useIsFocused();
  const [allPLaces, setAllPlaces] = useState([]);

  useEffect(() => {
    async function loadPlaces() {
      const result = await fetchPlaces();
      console.log(result);

      setAllPlaces(result);
    }

    if (isFocuesd) {
      loadPlaces();
    }
  }, [isFocuesd, route, setAllPlaces]);

  return <PlacesList places={allPLaces} />;
}

export default AllPlaces;
