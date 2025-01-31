const request = require('supertest');
const app = require('../server');
const mongoose = require('mongoose');
const { createClient } = require('redis');

const redisClient = createClient({
    url: process.env.REDIS_URL || "redis://127.0.0.1:6379"
});
redisClient.connect();

let authToken = "";

beforeAll(async () => {
    await request(app).delete('/api/auth/delete-test-user').send({ email: "bangadmin@example.com" });
    // Create Superadmin User and Login to Get JWT Token
    const signupRes = await request(app).post('/api/auth/signup').send({
        name: "Bang Admin",
        email: "bangadmin@example.com",
        password: "password",
        role: "superadmin"
    });

    console.log("Signup Response:", signupRes.body);

    const loginRes = await request(app).post('/api/auth/login').send({
        email: "bangadmin@example.com",
        password: "password"
    });

    console.log("Login Response:", loginRes.body);

    authToken = loginRes.body.token;
});

afterAll(async () => {
    await mongoose.connection.close();
    await redisClient.disconnect();
    await new Promise(resolve => setTimeout(resolve, 500));  // Ensure graceful shutdown
});

describe('School Management API', () => {
    it('should return a list of schools', async () => {
        const res = await request(app)
            .get('/api/schools')
            .set('Authorization', `Bearer ${authToken}`);

        console.log("🔹 GET /api/schools Response:", res.body);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    }, 15000);

    it('should create a new school', async () => {
        const res = await request(app)
            .post('/api/schools')
            .set('Authorization', `Bearer ${authToken}`)
            .send({ name: 'Test School', address: '123 Test Lane' });

        console.log("🔹 POST /api/schools Response:", res.body);

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('_id');
    }, 15000);
});
