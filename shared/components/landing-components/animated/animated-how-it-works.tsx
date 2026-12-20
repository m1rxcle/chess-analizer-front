import { Button } from "@/shared/ui/button"
import { handleOnMouseMove } from "@/shared/utils/handle-on-mouse-move"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronRight, Star } from "lucide-react"
import Link from "next/link"
gsap.registerPlugin(ScrollTrigger)
export const AnimatedHowItWorks = () => {
	useGSAP(() => {
		gsap.from(".how-it-works-item", {
			y: 100,
			opacity: 0,
			duration: 1,
			ease: "power2.out",
			scrollTrigger: {
				trigger: "#how-it-works",
				start: "top 80%",
			},
			stagger: 0.2,
		})

		gsap.from(".how-it-works-left ", {
			y: 150,
			opacity: 0,
			duration: 1.5,
			ease: "power2.out",
			scrollTrigger: {
				trigger: "#how-it-works",
				start: "top 80%",
			},
			stagger: 0.3,
		})

		gsap.from(".start-button", {
			y: 50,
			opacity: 0,
			duration: 3,
			ease: "power2.out",
			scrollTrigger: {
				trigger: ".how-it-works-item",
				start: "top 80%",
			},
			stagger: 0.3,
		})

		gsap.from(".how-it-works-right ", {
			x: 150,
			opacity: 0,
			duration: 1.5,
			ease: "power2.out",
			scrollTrigger: {
				trigger: "#how-it-works",
				start: "top 80%",
			},
			stagger: 0.3,
		})
	})

	return (
		<section id="how-it-works" className="min-h-screen mx-5 md:mx-10 scroll-mt-24 overflow-hidden">
			<div className="flex flex-col md:flex-row gap-10">
				<div onMouseMove={handleOnMouseMove} className="glass-effect px-8 py-10 rounded-3xl space-y-8 how-it-works-item">
					<h1 className="text-2xl font-bold">Как это работает?</h1>

					<div className="flex flex-col h-full gap-10 justify-around">
						<div className="flex flex-col  gap-3">
							<div className="flex items-start gap-5">
								<div className="flex flex-col items-center gap-2">
									<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent font-bold">1</div>
									<div className="h-20 w-px border border-dashed border-accent" />
								</div>

								<div className="space-y-2 how-it-works-left">
									<h3 className="text-lg font-semibold">Найдите игрока</h3>

									<p className="text-secondary">Введите никнейм игрока с Chess.com и мы найдем его партии</p>
								</div>
							</div>

							<div className="flex items-start gap-5">
								<div className="flex flex-col items-center gap-2">
									<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent font-bold">2</div>
									<div className="h-20 w-px border border-dashed border-accent" />
								</div>
								<div className="space-y-2 how-it-works-left">
									<h3 className="text-lg font-semibold">Выберите партию</h3>

									<p className="text-secondary">Выберите партию, которую хотите проанализировать</p>
								</div>
							</div>

							<div className="flex items-start gap-5">
								<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent font-bold">3</div>
								<div className="space-y-2 how-it-works-left">
									<h3 className="text-lg font-semibold">Получите анализ</h3>

									<p className="text-secondary">Получите подробный анализ ходов и ошибок в партии</p>
								</div>
							</div>
						</div>
						<Link href="/search" className="w-full start-button">
							<Button variant="ghost" className="cursor-pointer hover:text-accent border  border-white/30 rounded-full py-8 px-6 w-full">
								Начать сейчас
								<ChevronRight />
							</Button>
						</Link>
					</div>
				</div>

				<div onMouseMove={handleOnMouseMove} className="glass-effect rounded-3xl px-8 py-10 w-full how-it-works-item">
					<h1 className="text-2xl font-bold mb-8">Пример анализа</h1>
					<div className="flex flex-col md:items-start gap-4 lg:flex-row lg:justify-between ">
						<video className="rounded-lg w-full lg:w-1/2 pointer-events-none" src="/videos/how-it-works.mp4" muted autoPlay loop playsInline />
						<div className="flex flex-col gap-5">
							<div className="flex flex-col gap-2 border border-white/20 rounded-lg w-full how-it-works-right">
								<div className="border-b border-white/20 flex justify-between  p-2 bg-black/40 rounded-md">
									<span className="text-2xl">1. e4</span>
									<div className="bg-accent p-2 w-fit rounded-full">
										<Star size={20} className="text-white fill-white" />
									</div>
								</div>
								<div className=" border-b border-white/10">
									<div className="p-2 flex justify-between ">
										<span className="text-secondary text-xl">Лучший ход</span>
										<span className="text-xl">e4</span>
									</div>
								</div>
								<div className=" border-b border-white/10">
									<div className="flex justify-between p-2">
										<span className="text-secondary text-xl">Оценка</span>
										<span className="text-xl">+0.32</span>
									</div>
								</div>

								<div className="flex justify-between p-2">
									<span className="text-secondary text-xl">Глубина</span>
									<span className="text-xl">18</span>
								</div>
							</div>
							<div className="bg-accent/30 rounded-lg how-it-works-right">
								<div className="p-10 space-y-4">
									<div className="flex items-center gap-2">
										<div className="bg-accent p-1 w-fit rounded-full">
											<Star size={20} className="text-white fill-white" />
										</div>
										<h2>Отличный ход!</h2>
									</div>
									<p className="text-secondary">Вы контролируете центр и развиваете фигуры.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
