# Deployment Guide for Millennium Potter

This guide provides instructions for deploying the Millennium Potter backend and database to production environments.

## Database Deployment (MongoDB Atlas)

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up or log in
   - Create a new project named "Millennium Potter"

2. **Create a Cluster**
   - Click "Build a Cluster" and select the free tier option
   - Choose a cloud provider and region closest to your users
   - Click "Create Cluster"

3. **Set Up Database Access**
   - In the left sidebar, click "Database Access"
   - Click "Add New Database User"
   - Create a username and secure password
   - Set privileges to "Read and Write to Any Database"
   - Click "Add User"

4. **Set Up Network Access**
   - In the left sidebar, click "Network Access"
   - Click "Add IP Address"
   - For development, you can allow access from anywhere (0.0.0.0/0)
   - For production, add specific IP addresses
   - Click "Confirm"

5. **Get Connection String**
   - Once your cluster is created, click "Connect"
   - Select "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user's password
   - Replace `myFirstDatabase` with `millennium-potter`

## Backend Deployment (Heroku)

1. **Create Heroku Account**
   - Go to [Heroku](https://www.heroku.com/) and sign up or log in

2. **Install Heroku CLI**
   - Download and install the [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
   - Open a terminal and run `heroku login`

3. **Prepare Your Application**
   - Ensure your `package.json` has a start script: `"start": "node server.js"`
   - Ensure you have a `Procfile` with: `web: node server.js`
   - Update your `.env` file with the MongoDB Atlas connection string

4. **Create Heroku App**
   - In your project directory, run:
     ```
     heroku create millennium-potter-api
     ```

5. **Set Environment Variables**
   - Set your environment variables on Heroku:
     ```
     heroku config:set NODE_ENV=production
     heroku config:set MONGO_URI=your_mongodb_atlas_connection_string
     heroku config:set JWT_SECRET=your_jwt_secret
     heroku config:set JWT_EXPIRE=30d
     ```

6. **Deploy to Heroku**
   - Commit your changes to git:
     ```
     git add .
     git commit -m "Ready for deployment"
     ```
   - Push to Heroku:
     ```
     git push heroku main
     ```

7. **Open Your App**
   - Run `heroku open` to open your app in a browser
   - Your API will be available at `https://millennium-potter-api.herokuapp.com/`

## Setting Up Initial Data

1. **Create Admin User**
   - Use Postman or another API client to create the first admin user
   - Send a POST request to `/api/auth/register` with admin credentials
   - For the first user, you may need to modify the auth middleware temporarily

2. **Create Branches**
   - Create the Igando and Abule-Egba branches using the admin account
   - Send POST requests to `/api/branches`

## Monitoring and Maintenance

1. **Heroku Dashboard**
   - Monitor your application through the Heroku dashboard
   - Check logs with `heroku logs --tail`

2. **MongoDB Atlas Dashboard**
   - Monitor database performance and storage
   - Set up alerts for database metrics

## Backup Strategy

1. **Database Backups**
   - MongoDB Atlas provides automated backups on paid plans
   - For the free tier, implement a scheduled backup script

2. **Application Backups**
   - Maintain your codebase in a version control system
   - Consider implementing a CI/CD pipeline for automated deployments

## Security Considerations

1. **API Security**
   - Ensure all routes are properly protected with authentication
   - Use HTTPS for all communications
   - Implement rate limiting to prevent abuse

2. **Database Security**
   - Regularly rotate database credentials
   - Restrict network access to known IP addresses when possible
   - Enable MongoDB Atlas security features

## Scaling Considerations

1. **Heroku Dynos**
   - Upgrade to paid dynos for better performance
   - Consider using multiple dynos for high availability

2. **MongoDB Atlas Scaling**
   - Upgrade to paid tiers for better performance and storage
   - Consider sharding for very large datasets