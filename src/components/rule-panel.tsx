import { cn } from "@/lib/utils"
import { SunIcon, UtensilsIcon, DropletIcon, BanIcon, LucideProps } from "lucide-react"
import { EpicFail } from "@/components/epic-fail"
import { Metal_Mania } from "next/font/google"

const metalMania = Metal_Mania({
  weight: ["400"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-metal-mania",
  display: "swap",
})

type RuleNumber = 1 | 2 | 3

interface RuleNumberProp {
    no: RuleNumber
}

function RuleIcon({ no, ...props }: RuleNumberProp & Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>) {
    switch (no) {
        case 1:
            return <SunIcon {...props} />
        case 2:
            return <DropletIcon {...props} />  
        case 3:
            return <UtensilsIcon {...props} />
    }
}

function RuleText({ no, ...props }: RuleNumberProp & React.ComponentProps<"div">) {
    switch (no) {
        case 1:
            return <div {...props}>Do not expose to bright lights</div>
        case 2:
            return <div {...props}>Do not let them get wet</div>
        case 3:
            return <div {...props}>No feeding after midnight</div>
    }
}

export function RulePanel({ no, className, ...props }: RuleNumberProp & React.ComponentProps<"div">) {
    return (
        <div
            className={cn(className, "skew-x-0", "hover:skew-x-2", "bg-card", "border", "border-border", "rounded-lg", "p-4", "shadow-lg")}
            {...props}
            >
              <div className="flex gap-6">
                <div className="flex-initial grid items-center justify-items-center">
                  <RuleIcon no={no} className="col-start-1 row-start-1 w-16 h-16" />
                  <BanIcon className="col-start-1 row-start-1 w-32 h-32 text-destructive" />
                </div>
                <div className="grid">
                  <div className="flex flex-col my-auto gap-3 col-start-1 row-start-1">
                    <h2 className={`text-4xl flex-initial ${ metalMania.className }`}>Rule {no}</h2>
                    <RuleText no={no} className="flex-1 text-2xl" />
                  </div>
                  { no === 1 && <EpicFail className="col-start-1 row-start-1 h-32 justify-self-center scale-100 transition-all dark:scale-0" style={{ fill: "var(--color-destructive)", fillOpacity: .9, stroke: "none" }} /> }
                </div>
              </div>
        </div>
    )
}
