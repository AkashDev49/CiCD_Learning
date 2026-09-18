import sum from "./sum.js";

describe("test functions", () => {
	test("adds 2 + 2 is 4 ", () => {
		expect(sum(2, 2)).toBe(4);
	});

	test("adds -5 + -5 is -10 ", () => {
		expect(sum(-5, -5)).toBe(-10);
	});
});
