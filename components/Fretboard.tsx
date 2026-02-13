//general viewe of the fretboard, will be used to display the fretboard and the notes on it
//now is realized as a simple view with a button to test the layout,
// will be replaced with the actual fretboard later

import { instrumentPool } from "@/services/instrumentService";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const Guitar = instrumentPool.createGuitar("guitar1");

const FRETS = [0, 1, 2, 3, 4, 5]; // Лади (0 - відкрита струна)

export const Fretboard = () => {
  return (
    <View style={styles.fretboard}>
      {/* Малюємо лади (вертикальні лінії) */}
      {FRETS.map((fret) => (
        <View key={`fret-${fret}`} style={styles.fretLine} />
      ))}

      {/* Малюємо струни (горизонтальні лінії) */}
      <View style={styles.stringsContainer}>
        {Guitar.strings.map((string) => (
          <View key={`string-${string}`} style={styles.string}>
            {/* Тимчасово: порожні області для натискання на кожному ладу */}
            {FRETS.map((fret) => (
              <TouchableOpacity
                key={`fret-${fret}`}
                style={styles.fretCell}
                onPress={() => console.log(`Струна ${string}, Лад ${fret}`)}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  fretboard: {
    height: 200,
    backgroundColor: "#3d2b1f", // Колір дерева (палісандр)
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#222",
  },
  fretLine: {
    width: 5,
    height: "100%",
    backgroundColor: "#c0c0c0", // Колір металевих ладів
  },
  stringsContainer: {
    ...StyleSheet.absoluteFillObject, // Накладаємо струни поверх ладів
    justifyContent: "space-around",
  },
  string: {
    height: 2,
    backgroundColor: "#ffd700", // Колір струни (золотистий/бронзовий)
    flexDirection: "row",
  },
  fretCell: {
    flex: 1,
    height: 30, // Область для натискання
    top: -14, // Центруємо область натискання відносно струни
  },
});
