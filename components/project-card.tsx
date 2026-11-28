import { Github, ExternalLink } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  category?: string
  status?: "live" | "in-progress" | "completed"
  client?: string
}

const statusLabel = { live: "Live", "in-progress": "In progress", completed: "Completed" } as const

export default function ProjectCard({ title, description, technologies, githubUrl, liveUrl, category, status, client }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        {(category || status) && (
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {category && <Badge variant="outline">{category}</Badge>}
            {status && (
              <Badge variant={status === "in-progress" ? "default" : "secondary"}>
                {statusLabel[status]}
              </Badge>
            )}
          </div>
        )}
        <CardTitle>{title}</CardTitle>
        {client && <p className="text-sm text-muted-foreground mt-1">Client: {client}</p>}
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between pt-3 border-t">
        {githubUrl && (
          <Button variant="ghost" size="sm">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
              <Github className="h-4 w-4" />
              <span>Code</span>
            </a>
          </Button>
        )}
        {liveUrl && (
          <Button variant="ghost" size="sm">
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

