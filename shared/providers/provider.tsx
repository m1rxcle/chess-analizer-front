import { NuqsAdapter } from "nuqs/adapters/next/app"
import React from "react"
import { Toaster } from "../ui/toast"
import { SmoothScrollProvider } from "./smooth-scroll.provider"

export default function Provider({ children }: React.PropsWithChildren) {
	return (
		<NuqsAdapter>
			<SmoothScrollProvider />
			{children}
			<Toaster />
		</NuqsAdapter>
	)
}
