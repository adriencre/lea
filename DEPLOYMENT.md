# Deployment Guide for Lea App

This guide explains how to deploy the Lea nursing education app to Netlify.

## Prerequisites

1. A Netlify account
2. Your backend API deployed and accessible via HTTPS
3. Git repository with your code

## Netlify Deployment Configuration

The project is already configured with a `netlify.toml` file that includes:

- **Base Directory**: `Lea` (the React Native/Expo app directory)
- **Build Command**: `./build.sh` (installs dependencies and builds the web app)
- **Publish Directory**: `dist` (where Expo exports the web build)
- **Node Version**: 18

## Environment Variables

You need to set the following environment variable in Netlify:

- `EXPO_PUBLIC_API_URL`: The URL of your backend API (e.g., `https://your-backend-url.com/api`)

## Deployment Steps

1. **Connect to Git Provider**:
   - Go to Netlify dashboard
   - Click "New site from Git"
   - Connect your Git provider and select the repository

2. **Configure Build Settings**:
   - **Branch to deploy**: `main`
   - **Base directory**: `Lea` (should be auto-detected from netlify.toml)
   - **Build command**: `./build.sh` (should be auto-detected)
   - **Publish directory**: `dist` (should be auto-detected)

3. **Set Environment Variables**:
   - In the "Environment variables" section, add:
     - `EXPO_PUBLIC_API_URL` = `https://your-backend-url.com/api`

4. **Deploy**:
   - Click "Deploy site"
   - Wait for the build to complete

## Backend Deployment

Make sure your backend is deployed and accessible via HTTPS. The frontend will make API calls to the URL specified in `EXPO_PUBLIC_API_URL`.

## Troubleshooting

- **Build fails**: Check the build logs in Netlify dashboard
- **API calls fail**: Verify the `EXPO_PUBLIC_API_URL` is correct and the backend is accessible
- **Routing issues**: The netlify.toml includes redirect rules for SPA routing

## Local Development

To run locally:

```bash
cd Lea
npm install
npm run web
```

The app will be available at `http://localhost:8081` (or the port shown in terminal).
