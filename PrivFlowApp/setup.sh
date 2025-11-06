#!/bin/bash

# This script is for new developers to set up the Privflow project.

# Install npm dependencies
echo "Installing npm dependencies..."
npm install

# Install ruby dependencies
echo "Installing ruby dependencies..."
bundle install

# Install pods
echo "Installing pods..."
cd ios
pod install
cd ..

echo "Setup complete!"
