#!/bin/zsh

#=====================================
# SECURE DOCKER PUSH SCRIPT
# This scipt  logs into Docker Hub using PAT via STDIN
# tags the local image, and pushes it to the specified repository.
#
# PREREQS
# 1. DOCKER_USERNAME: Must be set in the env
# 2. DOCKER_PAT: Mustt be set in the env
# ====================================

# --- Configuration (Customize these values) ---
LOCAL_IMAGE_NAME="test-web"
TARGET_REPO="$DOCKER_USERNAME/$LOCAL_IMAGE_NAME"
IMAGE_TAG="latest"

# Check if env
