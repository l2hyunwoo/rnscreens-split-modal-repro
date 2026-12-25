import React from 'react';
import { Button, Modal, StyleSheet, Text, View } from 'react-native';
import { ScreenStack, ScreenStackItem, Split, Stack } from 'react-native-screens';

function Column({ text }: { text: string }) {
  return (
    <View style={styles.column}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

function SplitExample() {
  return (
    <Split.Host>
      <Split.Column>
        <Column text="Primary column" />
      </Split.Column>
      <Split.Column>
        <Column text="Secondary column" />
      </Split.Column>
    </Split.Host>
  );
}

type Case = 'root' | 'modal' | 'stack-v5' | 'stack-v4';

export default function App() {
  const [selected, setSelected] = React.useState<Case>();

  // Works: the view is in a window when the mounting transaction ends.
  if (selected === 'root') {
    return <SplitExample />;
  }
  // Blank: only React Native core and Split are involved.
  if (selected === 'modal') {
    return (
      <Modal visible animationType="none">
        <SplitExample />
      </Modal>
    );
  }
  // Blank.
  if (selected === 'stack-v5') {
    return (
      <Stack.Host>
        <Stack.Screen screenKey="split" activityMode="attached">
          <SplitExample />
        </Stack.Screen>
      </Stack.Host>
    );
  }
  // Blank.
  if (selected === 'stack-v4') {
    return (
      <ScreenStack style={styles.fill}>
        <ScreenStackItem
          screenId="split"
          activityState={2}
          headerConfig={{ hidden: true }}
          style={StyleSheet.absoluteFill}>
          <SplitExample />
        </ScreenStackItem>
      </ScreenStack>
    );
  }
  return (
    <View style={styles.menu}>
      <Button title="Split at the root (works)" onPress={() => setSelected('root')} />
      <Button title="Split in Modal (blank)" onPress={() => setSelected('modal')} />
      <Button title="Split in Stack v5 (blank)" onPress={() => setSelected('stack-v5')} />
      <Button title="Split in ScreenStack (blank)" onPress={() => setSelected('stack-v4')} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  menu: { flex: 1, justifyContent: 'center', gap: 16, backgroundColor: 'white' },
  column: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' },
  text: { fontSize: 24, color: 'black' },
});
