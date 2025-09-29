import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Imprint() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-6 bg-transparent">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Rules
            </Button>
          </Link>

          <h1 className="text-4xl font-bold mb-8">Impressum</h1>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-semibold mb-6 text-card-foreground">Angaben gemäß §5 TMG</h2>

          <div className="space-y-4 text-lg">
            <div>
              <p className="font-medium">Jan Günter</p>
              <p>c/o AutorenServices.de</p>
              <p>Birkenallee 24</p>
              <p>36037 Fulda</p>
              <p>Germany</p>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="font-semibold mb-2">Kontakt</h3>
              <p>
                E-Mail:{" "}
                <a href="mailto:contact@grimmlin.de" className="text-primary hover:underline">
                  contact@grimmlin.de
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors underline">
            Zurück zu den Grimmlin Regeln
          </Link>
        </div>
      </main>
    </div>
  )
}
