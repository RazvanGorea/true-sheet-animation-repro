import {
  ReanimatedTrueSheet,
  TrueSheet,
  useReanimatedTrueSheet,
} from "@lodev09/react-native-true-sheet";
import { useRef } from "react";
import { Button, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

export default function TabOneScreen() {
  const sheetRef = useRef<TrueSheet>(null);

  const { animatedIndex } = useReanimatedTrueSheet();

  return (
    <View style={styles.container}>
      <Button
        title="Open Sheet"
        onPress={() => {
          sheetRef.current?.present();
        }}
      />

      <ReanimatedTrueSheet ref={sheetRef} dimmed={false} detents={[0.1, 0.15]}>
        <Animated.View
          style={[
            { height: 100, backgroundColor: "red", opacity: animatedIndex },
          ]}
        />
      </ReanimatedTrueSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
