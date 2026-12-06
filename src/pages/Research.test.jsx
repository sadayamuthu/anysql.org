import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Research from './Research'
import { PAPERS, paperBibtex } from '../data/research'

const r = () => render(<MemoryRouter><Research /></MemoryRouter>)

describe('Research page', () => {
  it('lists each paper with its venue and status', () => {
    r()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Research')
    PAPERS.forEach((p) => {
      const section = within(document.getElementById(p.id))
      expect(section.getByRole('heading', { level: 2, name: p.title.startsWith(p.short) ? p.title : `${p.title} (${p.short})` })).toBeInTheDocument()
      expect(section.getByText(p.venue)).toBeInTheDocument()
      expect(section.getByText(p.status)).toBeInTheDocument()
      expect(section.getByRole('link', { name: p.session })).toHaveAttribute('href', p.program)
    })
  })

  it('links each artifact repository and anySQL commit or release', () => {
    r()
    const repos = screen.getAllByRole('link', { name: /Artifacts on GitHub/ }).map((a) => a.getAttribute('href'))
    expect(repos).toEqual(PAPERS.map((p) => p.artifacts))
    PAPERS.forEach((p) => {
      const section = within(document.getElementById(p.id))
      const link = p.anysqlCommit
        ? section.getByRole('link', { name: new RegExp(`anySQL commit ${p.anysqlCommit}`) })
        : section.getByRole('link', { name: new RegExp(`anySQL v${p.anysqlVersion} release`) })
      expect(link).toHaveAttribute('href', expect.stringMatching(p.anysqlCommit ? new RegExp(`/commit/${p.anysqlCommit}$`) : new RegExp(`/releases/tag/v${p.anysqlVersion}$`)))
    })
  })

  it('gives each paper its own BibTeX entry with a Copy button', () => {
    r()
    expect(screen.getByRole('button', { name: /^Copy BibTeX: Untraced by Design/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^Copy BibTeX: Unnoticed by Design/ })).toBeInTheDocument()
    const untraced = paperBibtex(PAPERS.find((p) => p.id === 'untraced-by-design'))
    expect(untraced).toMatch(/^@inproceedings\{sadayamuthu2026untraced,/)
    expect(untraced).toMatch(/\(CSTA\)\},/)
    const quiet = paperBibtex(PAPERS.find((p) => p.id === 'unnoticed-by-design'))
    expect(quiet).toMatch(/^@inproceedings\{sadayamuthu2026quiet,/)
    expect(quiet).toMatch(/\(AISSA\)\},/)
  })
})
