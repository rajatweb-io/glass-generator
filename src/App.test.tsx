import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { project } from './project.config'

describe('App', () => {
  it('shows the project name as the page heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: project.name })).toBeInTheDocument()
  })

  it('links back to rajatweb.io from the header and the footer badge', () => {
    render(<App />)
    const links = screen.getAllByRole('link', { name: /rajatweb\.io|built by rajat/i })
    expect(links).toHaveLength(2)
    links.forEach((link) => expect(link).toHaveAttribute('href', project.portfolioUrl))
  })
})

describe('generator', () => {
  beforeEach(() => window.history.replaceState(null, '', '/'))

  it('updates the CSS output and the URL when a preset is chosen', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Neon' }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('animation: glass-glow')
    expect(window.location.search).toContain('g=1')
  })

  it('restores settings from the URL', () => {
    window.history.replaceState(null, '', '/?b=30')
    render(<App />)
    expect(screen.getByRole('tabpanel')).toHaveTextContent('blur(30px)')
  })
})
