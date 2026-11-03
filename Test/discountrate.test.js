const request = require("supertest");                   //  Load supertest, what we use to send tests to API w/o a server started
const app = require("../server");                       //  Load the API (empty), crashes without

// Supertest = https://www.npmjs.com/package/supertest 
// JestJS = https://jestjs.io/docs/getting-started

// Putting all of the tests under one heading group
describe("POST /discount", () => {

    /*
    Template
    // Good Input
    // test("name",...) is one test case. Async used so we can await isnide as request isnt instant.
    test("", async () => {
        // POST to /discount with age and experience as json format
        // await the reply then store in (res)ponse
        const res = await request(app).post("/discount").send({ age: , experience: });
        // Check status code
        expect(res.statusCode).toBe();
        // Check the reply to see if it matches what we expect
        expect(res.body.discount_rate).toBe();
    });

    // Bad Input
    // test("name",...) is one test case. Async used so we can await isnide as request isnt instant.
    test("", async () => {
        // POST to /discount with age and experience as json format
        // await the reply then store in (res)ponse
        const res = await request(app).post("/discount").send({ age: , experience: });
        // Check status code
        expect(res.statusCode).toBe();
        // Check for error
        expect(res.body.error).toBe("Error");
    });
    */

    // Good Input
    test("", async () => {
        const res = await request(app).post("/discount").send({ age: , experience: });
        expect(res.statusCode).toBe();
        expect(res.body.discount_rate).toBe();
    });

    // Bad Input
    test("", async () => {
        const res = await request(app).post("/discount").send({ age: , experience: });
        expect(res.statusCode).toBe();
        expect(res.body.error).toBe("Error");
    });
});