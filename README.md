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
