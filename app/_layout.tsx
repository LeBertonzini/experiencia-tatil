import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Slot } from "expo-router";

export default function Layout() {
  return (
    // sem este componente, os gestos não funcionam
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Slot />
    </GestureHandlerRootView>
  );
}
