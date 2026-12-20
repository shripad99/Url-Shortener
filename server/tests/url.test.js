
const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../app');

// Test 1: Missing originalUrl
test('POST /url/shorten should return 400 when originalUrl is missing', async () => {

    const response = await request(app)
        .post('/url/shorten')
        .send({
            userId: 'user123'
        });

    assert.equal(response.status, 400);

    assert.deepEqual(response.body, {
        error: true,
        message: 'Original URL and user ID are required'
    });
});

// Test 2: Missing userId
test('POST /url/shorten should return 400 when userId is missing', async () => {

    const response = await request(app)
        .post('/url/shorten')
        .send({
            originalUrl: 'https://www.google.com'
        });

    assert.equal(response.status, 400);

    assert.deepEqual(response.body, {
        error: true,
        message: 'Original URL and user ID are required'
    });
});

// Test 3: Both fields missing
test('POST /url/shorten should return 400 when request body is empty', async () => {

    const response = await request(app)
        .post('/url/shorten')
        .send({});

    assert.equal(response.status, 400);

    assert.equal(response.body.error, true);
});
