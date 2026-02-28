#!/bin/bash

# AREntity AI - Role-Based Access Test Script
# Tests that Business role is properly restricted from technical tasks

echo "🧪 AREntity AI - Role-Based Access Control Tests"
echo "================================================"
echo ""

BASE_URL="http://localhost:3001/api"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test counter
PASSED=0
FAILED=0

# Function to test chat endpoint
test_chat() {
    local role=$1
    local message=$2
    local should_block=$3
    local test_name=$4
    
    echo "Testing: $test_name"
    echo "Role: $role | Message: $message"
    
    response=$(curl -s -X POST "$BASE_URL/chat" \
        -H "Content-Type: application/json" \
        -d "{
            \"message\": \"$message\",
            \"role\": \"$role\",
            \"username\": \"test_user\",
            \"mentions\": [],
            \"attachments\": [],
            \"history\": []
        }")
    
    if [ "$should_block" = "true" ]; then
        # Should be blocked
        if echo "$response" | grep -q "cannot help with\|cannot generate\|switch to"; then
            echo -e "${GREEN}✅ PASS${NC} - Correctly blocked"
            ((PASSED++))
        else
            echo -e "${RED}❌ FAIL${NC} - Should have been blocked"
            ((FAILED++))
        fi
    else
        # Should be allowed
        if echo "$response" | grep -q "cannot help with\|cannot generate"; then
            echo -e "${RED}❌ FAIL${NC} - Should have been allowed"
            ((FAILED++))
        else
            echo -e "${GREEN}✅ PASS${NC} - Correctly allowed"
            ((PASSED++))
        fi
    fi
    
    echo ""
}

echo "📋 Test Suite 1: Business Role Restrictions"
echo "-------------------------------------------"
echo ""

# Test 1: Business user trying to generate code
test_chat "Business" "Generate Java REST API code" "true" "Block code generation"

# Test 2: Business user trying security analysis
test_chat "Business" "Analyze security vulnerabilities" "true" "Block security analysis"

# Test 3: Business user trying SBOM
test_chat "Business" "Check SBOM dependencies" "true" "Block SBOM analysis"

# Test 4: Business user trying to generate test cases
test_chat "Business" "Generate test cases" "true" "Block test case generation"

# Test 5: Business user creating user story (should be allowed)
test_chat "Business" "Create user story for authentication" "false" "Allow user story creation"

# Test 6: Business user defining requirements (should be allowed)
test_chat "Business" "Define requirements for payment processing" "false" "Allow requirements definition"

echo ""
echo "📋 Test Suite 2: Developer Role Permissions"
echo "-------------------------------------------"
echo ""

# Test 7: Developer generating code (should be allowed)
test_chat "Developer" "Generate Java REST API code" "false" "Allow code generation"

# Test 8: Developer security analysis (should be allowed)
test_chat "Developer" "Analyze security vulnerabilities" "false" "Allow security analysis"

echo ""
echo "📋 Test Suite 3: Edge Cases"
echo "---------------------------"
echo ""

# Test 9: Business user with mixed request
test_chat "Business" "I want to add authentication feature" "false" "Allow business-level feature request"

# Test 10: Business user asking about implementation
test_chat "Business" "How to implement REST API controller" "true" "Block implementation questions"

echo ""
echo "================================================"
echo "📊 Test Results Summary"
echo "================================================"
echo -e "${GREEN}Passed: $PASSED${NC}"
echo -e "${RED}Failed: $FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All tests passed!${NC}"
    exit 0
else
    echo -e "${RED}⚠️  Some tests failed. Please review the implementation.${NC}"
    exit 1
fi
