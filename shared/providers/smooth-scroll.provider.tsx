"use client"

import Lenis from "lenis"
import { useEffect } from "react"
import { setLenis } from "../lib/lenis"

export const SmoothScrollProvider = () => {
	useEffect(() => {
		const lenis = new Lenis({
			anchors: {
				duration: 1.2,
			},
			allowNestedScroll: true,
		})

		setLenis(lenis)

		let rafId = 0

		const raf = (time: number) => {
			lenis.raf(time)
			rafId = requestAnimationFrame(raf)
		}

		rafId = requestAnimationFrame(raf)

		return () => {
			cancelAnimationFrame(rafId)
			setLenis(null)
			lenis.destroy()
		}
	}, [])

	return null
}
