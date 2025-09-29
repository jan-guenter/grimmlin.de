import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import Image from "next/image"
import { Metal_Mania } from "next/font/google"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircleIcon } from "lucide-react"
import { RulePanel } from "@/components/rule-panel"

const metalMania = Metal_Mania({
  weight: ["400"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-metal-mania",
  display: "swap",
})

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ThemeToggle />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className={`${metalMania.className} mb-8 text-balance`}>The Grimmlin Rules</h1>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 mb-16">
          <div className="flex-1 space-y-4 order-2 lg:space-y-6 lg:order-1">
            <RulePanel no={1} />
            <RulePanel no={2} />
            <RulePanel no={3} />
          </div>

          <div className="flex-shrink-0 mb-8 order-1 lg:mb-0 text-center lg:text-left lg:order-2">
            <div className="grid bg-card mx-auto lg:mx-0 border border-border rounded-lg shadow-2xl">
              <Image
                src="/grimmlin_light.png"
                alt="Grimmlin"
                width={400}
                height={538}
                className="col-start-1 row-start-1 mx-auto lg:mx-0 opacity-100 transition-all dark:opacity-0"
                unoptimized={true}
                unselectable="on"
                draggable={false}
                loading="eager"
                quality={100}
                priority
              />
              <Image
                src="/grimmlin_dark.png"
                alt="Grimmlin"
                width={400}
                height={538}
                className="col-start-1 row-start-1 mx-auto lg:mx-0 opacity-0 transition-all dark:opacity-100"
                unoptimized={true}
                unselectable="on"
                draggable={false}
                loading="eager"
                quality={100}
                priority
              />
            </div>
          </div>
        </div>

        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>AI Disclaimer</AlertTitle>
          <AlertDescription>
            <p><b>The images are AI generated, due to a lack of artistic talent.</b></p>
            <p>
              If you are an artist and want to provide real art for this page send an email to{" "}
              <a href="mailto:art@grimmlin.de" className="text-primary hover:underline font-medium">
                art@grimmlin.de
              </a>
            </p>
          </AlertDescription>
        </Alert>

        <footer className="text-center text-sm text-muted-foreground border-t border-border pt-6">
          <Link href="/imprint" className="hover:text-foreground transition-colors underline">
            Impressum
          </Link>
        </footer>
      </main>
    </div>
  )
}
