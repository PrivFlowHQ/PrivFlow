#!/bin/bash

# Privflow Developer Onboarding Script
# This script sets up your development environment automatically

echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                                                              ║"
echo "║              Welcome to Privflow! 🌊                         ║"
echo "║                                                              ║"
echo "║  Mission: Transform everyday data into clarity, control,    ║"
echo "║           confidence, and empowerment through AI             ║"
echo "║                                                              ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""
echo "This script will set up your development environment."
echo "Estimated time: 5-10 minutes"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first:"
    echo "   https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"
echo ""

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

echo "✅ npm $(npm --version) detected"
echo ""

# Step 1: Install JavaScript dependencies
echo "📦 Step 1/5: Installing JavaScript dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install npm dependencies"
    exit 1
fi
echo "✅ JavaScript dependencies installed"
echo ""

# Step 2: Install Ruby dependencies (for iOS)
echo "💎 Step 2/5: Installing Ruby dependencies (for iOS)..."
if command -v bundle &> /dev/null; then
    bundle install
    if [ $? -ne 0 ]; then
        echo "⚠️  Warning: Failed to install Ruby dependencies. iOS builds may not work."
    else
        echo "✅ Ruby dependencies installed"
    fi
else
    echo "⚠️  Bundler not found. iOS builds will not be available."
    echo "   To enable iOS development, install Ruby and Bundler:"
    echo "   https://www.ruby-lang.org/"
fi
echo ""

# Step 3: Install iOS dependencies (if on macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🍎 Step 3/5: Installing iOS dependencies (CocoaPods)..."
    if command -v pod &> /dev/null; then
        cd ios
        bundle exec pod install
        if [ $? -ne 0 ]; then
            echo "⚠️  Warning: Failed to install CocoaPods. iOS builds may not work."
        else
            echo "✅ iOS dependencies installed"
        fi
        cd ..
    else
        echo "⚠️  CocoaPods not found. iOS builds will not be available."
        echo "   Install with: sudo gem install cocoapods"
    fi
else
    echo "⏭️  Step 3/5: Skipping iOS setup (macOS required)"
fi
echo ""

# Step 4: Run validation checks
echo "🔍 Step 4/5: Running validation checks..."
npm run type-check
if [ $? -ne 0 ]; then
    echo "⚠️  TypeScript validation failed (this is expected if you haven't written code yet)"
else
    echo "✅ TypeScript validation passed"
fi

npm run lint
if [ $? -ne 0 ]; then
    echo "⚠️  Linting found issues (will auto-fix in next step)"
else
    echo "✅ Linting passed"
fi

# Auto-fix any lint issues
npm run lint:fix

echo ""

# Step 5: Run tests
echo "🧪 Step 5/5: Running tests..."
npm test -- --passWithNoTests
if [ $? -ne 0 ]; then
    echo "⚠️  Some tests failed. This is okay for initial setup."
else
    echo "✅ All tests passed"
fi
echo ""

# Print next steps
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                                                              ║"
echo "║                  🎉 Setup Complete! 🎉                       ║"
echo "║                                                              ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""
echo "📚 Next Steps:"
echo ""
echo "1. Read the mission and Phase 1 goals:"
echo "   cat docs/ONBOARDING.md"
echo ""
echo "2. Check current progress:"
echo "   cat docs/PHASE1_PROGRESS.md"
echo ""
echo "3. Review development workflow:"
echo "   cat DEVELOPMENT.md"
echo ""
echo "4. Start development server:"
echo "   npm start"
echo ""
echo "5. Run on Android (in another terminal):"
echo "   npm run android"
echo ""
echo "6. Before committing any changes:"
echo "   npm run validate"
echo ""
echo "📖 Key Documentation:"
echo "   - README.md           - Project overview and mission"
echo "   - docs/ONBOARDING.md  - New developer guide"
echo "   - DEVELOPMENT.md      - Development workflow"
echo "   - docs/ROLLOUT_PLAN.md - Product roadmap"
echo ""
echo "💬 Questions? Check GitHub Issues or reach out to the team!"
echo ""
echo "Happy coding! 🚀"
