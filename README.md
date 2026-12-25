# Split renders blank when it is attached to a window after mounting

Reproducer for `react-native-screens`, iOS. `Split.Host` shows its columns when it is rendered at the root, but it is blank inside a React Native `Modal`, a `Stack.Host` or a `ScreenStack`. React Navigation is not used.

- react-native-screens 5.0.0-beta.2
- React Native 0.89.1 (New Architecture, Hermes)

## Run

```sh
npm ci
cd ios && bundle install && bundle exec pod install && cd ..
npx react-native run-ios --mode Release
```

Tap one button. Relaunch the app to try another one.

| Button | Expected | Actual |
|---|---|---|
| Split at the root | columns are visible | columns are visible |
| Split in Modal | columns are visible | blank |
| Split in Stack v5 | columns are visible | blank |
| Split in ScreenStack | columns are visible | blank |

The screenshots are from a simulator in dark mode, where the blank area is black.

| Root | Modal |
|---|---|
| <img src="screenshots/root.png" width="240"> | <img src="screenshots/modal.png" width="240"> |

All of the code is in [App.tsx](App.tsx).

## Before and after a fix

These screenshots are from the example below, on an iPhone 17 Pro simulator (iOS 26.5) in dark mode. "Before" is `react-native-screens` at 338a2c24a. "After" is the same commit with a fix that installs the missed columns.

| | Modal | Stack v5 | ScreenStack | Mount during a push |
|---|---|---|---|---|
| Before | <img src="screenshots/before-modal.png" width="160"> | <img src="screenshots/before-stack-v5.png" width="160"> | <img src="screenshots/before-stack-v4.png" width="160"> | <img src="screenshots/before-late.png" width="160"> |
| After | <img src="screenshots/after-modal.png" width="160"> | <img src="screenshots/after-stack-v5.png" width="160"> | <img src="screenshots/after-stack-v4.png" width="160"> | <img src="screenshots/after-late.png" width="160"> |

In the last "Before" case the app hangs during the push animation.

<details>
<summary>Example</summary>

```tsx
import React from 'react';
import { Button, Modal, StyleSheet, Text, View } from 'react-native';
import {
  ScreenStack,
  ScreenStackItem,
  Split,
  Stack,
} from 'react-native-screens';

const Column = ({ text }: { text: string }) => (
  <View style={styles.center}>
    <Text style={styles.text}>{text}</Text>
  </View>
);

const SplitExample = () => (
  <Split.Host>
    <Split.Column>
      <Column text="Primary column" />
    </Split.Column>
    <Split.Column>
      <Column text="Secondary column" />
    </Split.Column>
  </Split.Host>
);

// Renders the Split 150 ms after mounting, that is during the push animation.
function LateSplitExample() {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const timeout = setTimeout(() => setReady(true), 150);
    return () => clearTimeout(timeout);
  }, []);
  return ready ? <SplitExample /> : <Column text="Loading" />;
}

type Case = 'modal' | 'stack-v5' | 'stack-v4' | 'late';

export default function App() {
  const [selected, setSelected] = React.useState<Case>();
  const menu = (
    <View style={styles.center}>
      <Button title="Modal" onPress={() => setSelected('modal')} />
      <Button title="Stack v5" onPress={() => setSelected('stack-v5')} />
      <Button title="ScreenStack" onPress={() => setSelected('stack-v4')} />
      <Button title="Mount during a push" onPress={() => setSelected('late')} />
    </View>
  );

  if (selected === 'stack-v5') {
    return (
      <Stack.Host>
        <Stack.Screen screenKey="split" activityMode="attached">
          <SplitExample />
        </Stack.Screen>
      </Stack.Host>
    );
  }
  return (
    <ScreenStack style={styles.fill}>
      <ScreenStackItem
        screenId="menu"
        activityState={2}
        headerConfig={{ hidden: true }}
        style={StyleSheet.absoluteFill}>
        {menu}
        <Modal visible={selected === 'modal'} animationType="slide">
          <SplitExample />
        </Modal>
      </ScreenStackItem>
      {(selected === 'stack-v4' || selected === 'late') && (
        <ScreenStackItem
          screenId="split"
          activityState={2}
          headerConfig={{ hidden: true }}
          style={StyleSheet.absoluteFill}>
          {selected === 'late' ? <LateSplitExample /> : <SplitExample />}
        </ScreenStackItem>
      )}
    </ScreenStack>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  text: { fontSize: 24 },
});
```

</details>
