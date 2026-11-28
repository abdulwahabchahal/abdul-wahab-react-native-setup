# React Native Sign Up & Login App

A simple React Native authentication UI assignment with sign-up and login screens. It demonstrates reusable form components, state management with `useState`, conditional rendering, and basic in-memory credential matching.

## Features

- Sign-up and login screens inspired by the provided design reference
- Reusable text input and button components
- Sign-up fields for full name, email, date of birth, phone number, and password
- In-memory storage for multiple registered users
- Login checks email and password and displays a success or failure alert
- Password visibility toggle
- Login screen includes forgot-password and Google/Facebook buttons for UI demonstration
- No navigation, state-management, or UI component libraries

> **Demo limitations:** Registered users are stored only in app memory and are lost when the app restarts. This is not production authentication. Forgot password and social sign-in buttons are visual/demo interactions and do not connect to external services.

## Requirements

- Node.js `>= 22.11.0`
- npm
- Android Studio with an Android SDK and configured emulator, or a connected Android device
- React Native development environment set up for your platform

For platform setup instructions, see the [React Native environment setup guide](https://reactnative.dev/docs/set-up-your-environment).

## Run on Android

From the project directory, install dependencies:

```powershell
npm install
```

Start an Android emulator in Android Studio's Device Manager, or connect an Android device with USB debugging enabled. Then run:

```powershell
npm run android
```

The command builds and installs the app, and normally starts Metro if it is not already running. If Metro is already using port 8081, the CLI may ask whether to use another port; accept the prompt or stop the other Metro process before trying again.

Alternatively, start Metro in one terminal and install/run the app from a second terminal:

```powershell
# Terminal 1
npm start
```

```powershell
# Terminal 2
npm run android
```

## Run on iOS

iOS builds require macOS with Xcode installed. Install CocoaPods dependencies if needed, then run:

```sh
bundle install
bundle exec pod install
npm run ios
```

## Verify

Run the available lint, TypeScript, and test checks:

```sh
npm run lint
npx tsc --noEmit
npm test -- --runInBand
```

## Try the app

The app opens on the sign-up screen. Create an account with a name, email, and password; date of birth and phone are optional. After registration, the app switches to login. Use the same email and password to see the successful-login alert, or enter different credentials to see the failure alert.
