#!/bin/bash
# Install missing peer dependencies to remove build warnings
npm install --save-dev @react-native-async-storage/async-storage pino-pretty --legacy-peer-deps
