import { project } from '../project.config'

export function BuiltByBadge() {
  return (
    <footer className="built-by">
      <a href={project.portfolioUrl} className="built-by__badge">
        Built by <strong>Rajat</strong>
      </a>
      <a href={project.caseStudyUrl} className="built-by__link">
        Read the case study
      </a>
    </footer>
  )
}
