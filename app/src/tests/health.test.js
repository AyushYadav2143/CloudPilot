
import request from "supertest";
import app from "../app.js";

describe("Health Check API", () => {

    test("GET /health should return 200 and healthy status", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);

        expect(response.body).toEqual({
            status: "healthy",
            application: "TaskFlow API"
        });
    });

    test("GET /api/v1/version should return application version", async () => {
        const response = await request(app).get("/api/v1/version");

        expect(response.statusCode).toBe(200);

        expect(response.body.version).toBe("1.0.0");
    });

});
