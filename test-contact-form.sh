#!/bin/bash

echo "🧪 Testing Contact Form API..."
echo ""

# Test 1: Valid submission
echo "✅ Test 1: Valid submission"
curl -X POST http://localhost:4321/api/contact \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
  -d "name=Test User" \
  -d "phone=0744420905" \
  -d "email=test@example.com" \
  -d "category=B" \
  -d "message=Test message from script" \
  -w "\nHTTP Status: %{http_code}\n\n"

echo ""
echo "---"
echo ""

# Test 2: Missing required field
echo "❌ Test 2: Missing required field (should fail)"
curl -X POST http://localhost:4321/api/contact \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
  -d "name=Test User" \
  -d "email=test@example.com" \
  -w "\nHTTP Status: %{http_code}\n\n"

echo ""
echo "---"
echo ""

# Test 3: Bot detection
echo "🤖 Test 3: Bot user-agent (should fail)"
curl -X POST http://localhost:4321/api/contact \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -H "User-Agent: bot/1.0" \
  -d "name=Test User" \
  -d "phone=0744420905" \
  -d "category=B" \
  -w "\nHTTP Status: %{http_code}\n\n"

echo ""
echo "🎉 Tests completed!"
