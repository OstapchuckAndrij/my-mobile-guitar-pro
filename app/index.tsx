import { navigate } from "expo-router/build/global-state/routing";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.testView}>
        <Pressable
          style={({ pressed }) => [
            {
              backgroundColor: pressed ? "grey" : "black",
            },
            styles.button,
          ]}
          onPress={() => navigate("/test")}
        >
          <Text style={styles.textStyle}>Click Me!</Text>
        </Pressable>
        <Text>Click to see something special!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  testView: {
    padding: 20,
    width: "50%",
    height: "25%",
  },
  textStyle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },
  button: {
    padding: 20,
    width: "100%",
    color: "white",
    borderRadius: 10,
    shadowColor: "black",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
});
