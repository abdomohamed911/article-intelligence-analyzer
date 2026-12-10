/**
 * @jest-environment node
 */

// axios is mocked, so these tests never call MeaningCloud and never need a key.
jest.mock("axios");

const axios = require("axios");
const { analyze } = require("../analyse");

describe("analyze", () => {
    afterEach(() => jest.clearAllMocks());

    test("maps a sentiment response into the sample shape the client expects", async () => {
        axios.get.mockResolvedValue({
            data: {
                status: { code: "0", msg: "OK" },
                score_tag: "P",
                agreement: "AGREEMENT",
                subjectivity: "OBJECTIVE",
                confidence: "91",
                irony: "NONIRONIC",
            },
        });

        const result = await analyze("https://example.com/article", "fake-key");

        expect(result.status).toBe("0");
        expect(result.sample).toEqual({
            score_tag: "P",
            agreement: "AGREEMENT",
            subjectivity: "OBJECTIVE",
            confidence: "91",
            irony: "NONIRONIC",
        });
        expect(axios.get).toHaveBeenCalledTimes(1);
    });

    test("returns an error object when the URL cannot be fetched (code 100)", async () => {
        axios.get.mockResolvedValue({ data: { status: { code: "100", msg: "Operation denied" } } });

        const result = await analyze("not-a-url", "fake-key");

        expect(result).toEqual({ code: "100", msg: "please enter a valid URL" });
    });

    test("passes the API's own message through for other error codes (code 212)", async () => {
        axios.get.mockResolvedValue({
            data: { status: { code: "212", msg: "No text found" } },
        });

        const result = await analyze("https://example.com/empty", "fake-key");

        expect(result).toEqual({ code: "212", msg: "No text found" });
    });
});
