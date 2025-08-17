# Potters Bank Deployment Guide

This guide provides instructions for deploying the Potters Bank application to production environments. We'll use Vercel for the frontend React application and Railway for the backend Node.js API.

## Prerequisites

- GitHub account
- Vercel account (for frontend deployment)
- Railway account (for backend deployment)
- MongoDB Atlas account (for production database)

## Frontend Deployment with Vercel

Vercel is a cloud platform for static sites and serverless functions that's perfect for React applications.

### Step 1: Prepare Your Frontend Code

1. Ensure your frontend code is in a clean state and all features are working correctly
2. Update the API base URL in `client/src/utils/axios.js` to point to your production backend URL
3. Make sure all environment variables are properly configured

```javascript
// Example update in axios.js
const instance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://your-backend-url.railway.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Step 2: Create a Vercel Account

1. Go to [vercel.com](https://vercel.com) and sign up for an account
2. Connect your GitHub account to Vercel

### Step 3: Deploy to Vercel

1. Push your code to a GitHub repository
2. From the Vercel dashboard, click "New Project"
3. Import your GitHub repository
4. Configure the project settings:
   - Set the Framework Preset to "Create React App" or "Vite"
   - Set the Root Directory to "client"
   - Configure environment variables (if needed)
5. Click "Deploy"

### Step 4: Configure Custom Domain (Optional)

1. From your project dashboard, go to "Settings" > "Domains"
2. Add your custom domain and follow the verification steps

## Backend Deployment with Railway

Railway is a modern platform for deploying applications with built-in CI/CD, databases, and monitoring.

### Step 1: Prepare Your Backend Code

1. Ensure your backend code is in a clean state and all features are working correctly
2. Update CORS settings in `server.js` to allow requests from your frontend domain

```javascript
// Example CORS configuration in server.js
app.use(cors({
  origin: ['https://your-frontend-domain.vercel.app', 'https://your-custom-domain.com'],
  credentials: true
}));
```

3. Make sure your MongoDB connection string uses environment variables

### Step 2: Create a Railway Account

1. Go to [railway.app](https://railway.app) and sign up for an account
2. Connect your GitHub account to Railway

### Step 3: Set Up MongoDB Atlas

1. Create a MongoDB Atlas account if you don't have one
2. Create a new cluster for production
3. Configure network access to allow connections from anywhere (or specific IP ranges)
4. Create a database user with appropriate permissions
5. Get your MongoDB connection string

### Step 4: Deploy to Railway

1. Push your code to a GitHub repository
2. From the Railway dashboard, click "New Project" > "Deploy from GitHub repo"
3. Select your repository
4. Configure the project settings:
   - Set the Root Directory to "server" (if your backend is in a subdirectory)
   - Add environment variables:
     - `NODE_ENV=production`
     - `PORT=5000` (Railway will automatically assign a port, but this is used as a fallback)
     - `MONGO_URI=your_mongodb_atlas_connection_string`
     - `JWT_SECRET=your_jwt_secret`
     - Any other environment variables your app needs
5. Click "Deploy"

### Step 5: Configure Custom Domain (Optional)

1. From your project dashboard, go to "Settings" > "Domains"
2. Add your custom domain and follow the verification steps

## Continuous Deployment

Both Vercel and Railway support continuous deployment. When you push changes to your GitHub repository, they will automatically rebuild and redeploy your application.

## Monitoring and Maintenance

### Frontend (Vercel)

1. Use the Vercel dashboard to monitor deployments and performance
2. Set up alerts for deployment failures
3. Review analytics and error logs

### Backend (Railway)

1. Use the Railway dashboard to monitor your application
2. Check logs for errors and performance issues
3. Set up monitoring alerts

### Database (MongoDB Atlas)

1. Set up database monitoring in MongoDB Atlas
2. Configure backup schedules
3. Monitor database performance and optimize as needed

## Scaling Considerations

### Frontend

- Vercel automatically scales your frontend application
- Use a CDN for static assets (Vercel includes this)
- Implement code splitting and lazy loading for better performance

### Backend

- Railway can scale your backend application as needed
- Consider implementing caching for frequently accessed data
- Use connection pooling for database connections

### Database

- MongoDB Atlas offers various scaling options
- Consider sharding for very large datasets
- Implement proper indexing for query optimization

## Troubleshooting

### Common Issues with Vercel

1. Build failures: Check build logs for errors
2. Environment variables: Ensure all required variables are set
3. API connectivity: Verify CORS settings and API URLs

### Common Issues with Railway

1. Connection issues: Check network settings and firewall rules
2. Environment variables: Verify all required variables are set
3. Memory/CPU limits: Monitor resource usage and upgrade if needed

## Security Best Practices

1. Keep all dependencies updated
2. Use environment variables for sensitive information
3. Implement proper authentication and authorization
4. Set up HTTPS for all connections
5. Regularly audit your application for security vulnerabilities
6. Implement rate limiting to prevent abuse

## Backup and Disaster Recovery

1. Set up regular database backups
2. Document the deployment process for quick recovery
3. Consider multi-region deployments for critical applications
4. Test recovery procedures regularly

---

For any questions or issues with deployment, please contact the development team.