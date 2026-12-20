import { convertToPairMove } from "@/shared/utils/convert-pair-moves"
import { describe, expect, it } from "vitest"

describe("convert-pair-moves", () => {
	it("should return empty array if moves array is empty", () => {
		expect(convertToPairMove([])).toEqual([])
	})

	it("should return the last move without a pair when moves count is odd", () => {
		expect(convertToPairMove(["e4", "e5", "Nf3"])).toEqual([
			["e4", "e5"],
			["Nf3", undefined],
		])
	})

	it("should return array of pairs moves from array of strings", () => {
		expect(convertToPairMove(["e4", "e5", "Nf3", "Bc6"])).toEqual([
			["e4", "e5"],
			["Nf3", "Bc6"],
		])
	})

	it("should handle a single move", () => {
		expect(convertToPairMove(["e4"])).toEqual([["e4", undefined]])
	})
})
