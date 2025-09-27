import * as SQLite from "expo-sqlite";
import { Place } from "../models/places";

const database = SQLite.openDatabaseSync("places.db");

export function init() {
  return database.runAsync(`
        CREATE TABLE IF NOT EXISTS places (
            id INTEGER PRIMARY KEY NOT NULL,
            title TEXT NOT NULL,
            imageUri TEXT NOT NULL,
            address TEXT NOT NULL
        )
    `);
}

export function insertPlace(place) {
  return database.runAsync(
    `
            INSERT INTO places (title, imageUri, address)
            VALUES (?, ?, ?)
        `,
    [place.title, place.imageUri, place.address]
  );
}

export async function fetchPlaces() {
  const result = await database.getAllAsync("SELECT * FROM places");

  const places = [];

  for (const dp of result) {
    places.push(new Place(dp.title, dp.imageUri, dp.address, dp.id));
  }

  return places;
}

export async function fetchPlaceDetails(id) {
  const dbPlace = await database.getFirstAsync(
    "SELECT * FROM places WHERE id = ?",
    [id]
  );

  const place = new Place(
    dbPlace.title,
    dbPlace.imageUri,
    dbPlace.address,
    dbPlace.id
  );

  return place;
}
