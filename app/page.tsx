import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WRITINGS } from "@/lib/writings"

function Polaroid({
  src,
  alt,
  caption,
  rotate,
  className,
}: {
  src: string
  alt: string
  caption: string
  rotate: number
  className?: string
}) {
  return (
    <div
      className={`bg-card border border-border shadow-md p-3 pb-6 w-40 sm:w-48 ${className ?? ""}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="relative w-full h-32 sm:h-40 overflow-hidden">
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
      <p className="text-center text-lg mt-2">{caption}</p>
    </div>
  )
}

function ExpLogo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-border bg-card">
      <Image src={src} alt={`${alt} logo`} fill className="object-contain p-1.5" sizes="48px" />
    </div>
  )
}

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen text-foreground">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
          <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-foreground rotate-[-2deg]">
            <Image
              src="/profile.JPG?height=400&width=400"
              alt="Profile picture"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl mb-2">Hi there, I'm Rahul 👋</h1>
            <p className="text-2xl mb-4">I love building things, trying new things, and meeting new people</p>

            <div className="flex gap-3 justify-center md:justify-start">
              <Button variant="outline" size="icon" asChild>
                <Link href="https://github.com/rschavali02" target="_blank">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <Link href="https://www.linkedin.com/in/rahul-chavali/" target="_blank">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <Link href="mailto:rahul.chavali1@gmail.com">
                  <Mail className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="about" className="mb-12">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="writing">Writing</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">About Me</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-lg">
                  I'm a builder who loves working on products people actually enjoy using — currently doing that as a
                  forward deployed engineer at Ciridae, shipping voice agents that go straight into customers' hands.
                  Outside of building, I'm usually chasing a new hobby, watching the Chiefs or Manchester United,
                  playing a card game, or enjoying the outdoors!
                </p>

                <div className="flex flex-wrap justify-center gap-4 py-4">
                  <Polaroid src="/photos/outdoors.jpg" alt="Hiking outdoors" caption="Outdoors" rotate={-6} className="mt-4" />
                  <Polaroid src="/photos/superheroes.jpg" alt="Superhero face paint" caption="Superheroes" rotate={4} />
                  <Polaroid src="/photos/poker.jpg" alt="Poker chips" caption="Poker" rotate={-3} className="mt-6" />
                  <Polaroid src="/photos/board-games.jpg" alt="Playing Catan" caption="Board Games" rotate={5} />
                  <Polaroid src="/photos/chiefs.jpg" alt="KC Chiefs fans" caption="KC Chiefs" rotate={-4} className="mt-4" />
                  <Polaroid src="/photos/drumming.jpg" alt="Drumming on stage" caption="Drumming" rotate={3} />
                  <Polaroid src="/photos/soccer.jpg" alt="Soccer stadium" caption="Soccer" rotate={-5} className="mt-6" />
                </div>

                <div>
                  <h3 className="text-2xl mb-2">I love trying new things!</h3>
                  <p className="mb-2">Here are some recent attempts at getting out of my comfort zone:</p>
                  <ul className="list-disc list-inside space-y-1 text-lg">
                    <li>Learning to surf</li>
                    <li>Went to the driving range (once)</li>
                    <li>Joined a morning workout group</li>
                    <li>Volunteered for trash pickup in the Mission district</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl mb-2">Education</h3>
                  <p className="text-lg">
                    Graduated from Washington University in St. Louis in 2026 with a B.S. in Math &amp; Computer
                    Science &mdash; in three years.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experience" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">Experience</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-lg">
                <div className="flex items-start gap-4">
                  <ExpLogo src="/logos/ciridae.png" alt="Ciridae" />
                  <div>
                    <p className="font-bold">Forward Deployed Engineer — Ciridae</p>
                    <p className="text-base text-muted-foreground">Sept 2026 — now · San Francisco · backed by Accel, a16z and General Catalyst</p>
                    <p>
                      Shipped a production voice agent for a smart-grid IoT company in a month — it now answers all
                      1,000+ weekly calls, handles a quarter of them end to end, and cut reps&apos; intake questions by
                      80%. Built the evals behind it (decision accuracy 85% → 97% across 1,000+ simulations), a call
                      observability dashboard, and a self-serve policy studio that regression-tests every change
                      against past calls before it goes live, with one-click rollback.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ExpLogo src="/logos/salesforce.svg" alt="Salesforce" />
                  <div>
                    <p className="font-bold">Associate Product Manager Intern — Salesforce</p>
                    <p className="text-base text-muted-foreground">Summer 2026 · Agentforce Commerce</p>
                    <p>
                      Led end-to-end delivery of a reviews/UGC shopping agent prototype, and built a unified analytics
                      dashboard for 200+ customers. Presented AI-native prototyping to 100+ PMs cloud-wide.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ExpLogo src="/logos/deepgram.png" alt="Deepgram" />
                  <div>
                    <p className="font-bold">Voice AI Engineering &amp; Product Associate — Deepgram (YC16)</p>
                    <p className="text-base text-muted-foreground">May 2025 — May 2026</p>
                    <p>
                      A year across the company: engineered a natural-language flow builder for spinning up voice
                      agents, wrote the skills, evals and guardrails behind them, and drove MVP demos that turned
                      customer problems into shipped prototypes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ExpLogo src="/logos/washu.png" alt="McKelvey Fellowship at WashU" />
                  <div>
                    <p className="font-bold">President &amp; Founding Exec — McKelvey Fellowship</p>
                    <p className="text-base text-muted-foreground">Dec 2024 — May 2026 · WashU</p>
                    <p>
                      Co-founded an organization of 60+ connecting WashU&apos;s engineering and builder ecosystem. Led a
                      board including Jim McKelvey (co-founder, Square), Hal Barron (founder, Altos Labs), Maxine Clark
                      (founder, Build-A-Bear) and Dev Bala (VP Product). Hosted a hackathon sponsored by 8VC and Meta.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ExpLogo src="/logos/washu.png" alt="Washington University in St. Louis" />
                  <div>
                    <p className="font-bold">B.S. Math &amp; Computer Science — Washington University in St. Louis</p>
                    <p className="text-base text-muted-foreground">Aug 2023 — May 2026 · finished in three years</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>GFC Sim (Erevos)</CardTitle>
                  </div>
                  <CardDescription>Multi-agent voice + map simulator</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    A simulator that lets Special Forces commanders rehearse high-stakes decisions against multi-agent
                    voice and map scenarios. Flew to Fort Bragg to demo it to operators, and worked with ex-special
                    forces to model how radio nets actually run.
                  </p>
                </CardContent>
                <CardFooter>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Founding Product Engineer</Badge>
                    <Badge variant="secondary">Voice agents</Badge>
                    <Badge variant="secondary">Simulation</Badge>
                  </div>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>EVA (EMT Virtual Assistant)</CardTitle>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href="https://github.com/koji0701/devfest-2026" target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <CardDescription>XR / Voice AI</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    An XR voice assistant for EMTs that automates ePCR hospital forms — records patient interactions,
                    diarizes and cleans audio, generates report content, and fills out the form via browser agents
                    before the ambulance even arrives.
                  </p>
                </CardContent>
                <CardFooter>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">XR</Badge>
                    <Badge variant="secondary">11Labs</Badge>
                    <Badge variant="secondary">Gemini</Badge>
                    <Badge variant="secondary">Browser Use</Badge>
                    <Badge variant="secondary">Google DevFest Winner</Badge>
                    <Badge variant="secondary">ElevenLabs Prize</Badge>
                  </div>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>VocalFlow</CardTitle>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href="https://github.com/RahulC-DG/VoiceCreation" target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <CardDescription>Typescript / Web</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>A voice-first AI assistant that helps users design and build web applications through natural conversation.</p>
                </CardContent>
                <CardFooter>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">25,000+ impressions</Badge>
                    <Badge variant="secondary">AI</Badge>
                    <Badge variant="secondary">Typescript</Badge>
                    <Badge variant="secondary">Deepgram</Badge>
                    <Badge variant="secondary">OpenAI</Badge>
                    <Badge variant="secondary">Anthropic</Badge>
                  </div>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>AI Voice Assistant</CardTitle>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href="https://github.com/rschavali02/AI-Voice-Assistant" target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <CardDescription>Python</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>A voice assistant powered by AI that can perform various tasks through voice commands.</p>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-2">
                    <Badge variant="secondary">AI</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Speech-to-Text</Badge>
                    <Badge variant="secondary">GroqCloud</Badge>
                    <Badge variant="secondary">Llama3</Badge>
                  </div>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>Semantic Caching Tool</CardTitle>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href="https://github.com/rschavali02/Semantic_Caching_Tool" target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <CardDescription>Python</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>An intelligent caching system that understands the semantic meaning of queries.</p>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Caching</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Redis</Badge>
                    <Badge variant="secondary">OpenAI Embedding Model</Badge>
                    <Badge variant="secondary">Vector Store</Badge>
                  </div>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>ML Research: CNN Image Denoiser</CardTitle>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href="https://github.com/rschavali02/ML-Research--UNET-1D-CNN-Image-Denoiser" target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <CardDescription>Python</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>A deep learning model that removes noise from images using convolutional neural networks.</p>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-2">
                    <Badge variant="secondary">CNN</Badge>
                    <Badge variant="secondary">Computer Vision</Badge>
                    <Badge variant="secondary">PyTorch</Badge>
                  </div>
                </CardFooter>
              </Card>



            </div>
          </TabsContent>

          <TabsContent value="writing" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">Writing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {WRITINGS.length === 0 ? (
                  <p className="text-lg text-muted-foreground">
                    Nothing up yet &mdash; working on it. In the meantime you can find me on{" "}
                    <Link href="https://www.linkedin.com/in/rahul-chavali/" target="_blank" className="text-accent hover:underline">
                      LinkedIn
                    </Link>
                    .
                  </p>
                ) : (
                  WRITINGS.map((w) => (
                    <Link key={w.href} href={w.href} target={w.href.startsWith("http") ? "_blank" : undefined} className="block group">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <p className="text-2xl group-hover:text-accent transition-colors">{w.title}</p>
                        <p className="text-base text-muted-foreground">
                          {w.date}
                          {w.readingTime ? ` · ${w.readingTime}` : ""}
                        </p>
                      </div>
                      {w.blurb && <p className="text-lg text-muted-foreground mt-1">{w.blurb}</p>}
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>

        {/* Footer */}
        <footer className="text-center text-muted-foreground mt-12">
          <p>© {new Date().getFullYear()} Rahul Chavali. All rights reserved.</p>
          <p className="text-sm mt-1">Built with Next.js and Tailwind CSS</p>
        </footer>
      </div>
    </main>
  )
}
