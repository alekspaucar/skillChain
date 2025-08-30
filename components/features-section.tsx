import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, TrendingUp, Users } from "lucide-react"

const features = [
  {
    icon: Trophy,
    title: "Earn Recognition",
    description: "Receive tokens for your skills when you help others in your community",
  },
  {
    icon: TrendingUp,
    title: "Build Reputation",
    description: "Your skill levels grow with community validation and peer recognition",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Transparent, blockchain-based reputation system powered by your peers",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose SkillChain?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join a community that values expertise and rewards contribution
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
