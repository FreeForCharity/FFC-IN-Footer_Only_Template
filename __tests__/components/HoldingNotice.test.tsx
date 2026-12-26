import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import RootPage from '../../src/app/page'
import Footer from '../../src/components/footer'
import HoldingNotice from '../../src/components/home-page/HoldingNotice'
import type { HoldingPage } from '../../src/data/holding-page'
import { siteConfig } from '../../src/lib/site.config'

// This repository's own setting must not decide what these tests see.
jest.mock('@/data/holding-page', () => ({ holdingPage: null }))

expect.extend(toHaveNoViolations)

const unknown: HoldingPage = {
  domain: 'example.org',
  originalUser: '',
  appliedOn: '',
  originalUse: '',
  lastSeenWorking: '',
  archiveUrl: '',
  openToOthers: false,
}

const known: HoldingPage = {
  domain: 'example.org',
  originalUser: 'Example Pantry, in Springfield, Ohio',
  appliedOn: 'June 2023',
  originalUse: 'The food pantry’s opening hours and news',
  lastSeenWorking: 'March 2024',
  archiveUrl: 'https://web.archive.org/web/20240301000000/https://example.org/',
  openToOthers: true,
}

describe('HoldingNotice', () => {
  it('names the domain and leaves the top-level heading to the page below', () => {
    render(<HoldingNotice page={unknown} />)
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('on hold')
    expect(screen.getByText('example.org')).toBeInTheDocument()
  })

  it('says a missing fact is being confirmed instead of leaving a gap', () => {
    render(<HoldingNotice page={unknown} />)
    expect(screen.getAllByText("We're still confirming this.")).toHaveLength(4)
    expect(screen.getByText("We're looking for one in the Internet Archive.")).toBeInTheDocument()
  })

  it('shows each confirmed fact and links the saved copy', () => {
    render(<HoldingNotice page={known} />)
    expect(screen.getByText(known.originalUser)).toBeInTheDocument()
    expect(screen.getByText('Date of application')).toBeInTheDocument()
    expect(screen.getByText(known.appliedOn)).toBeInTheDocument()
    expect(screen.getByText(known.originalUse)).toBeInTheDocument()
    expect(screen.getByText(known.lastSeenWorking)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Internet Archive/ })).toHaveAttribute(
      'href',
      known.archiveUrl
    )
  })

  it.each(['http://web.archive.org/web/2024/x', 'https://example.org/', 'javascript:alert(1)'])(
    'does not link %s as a saved copy',
    (archiveUrl) => {
      render(<HoldingNotice page={{ ...known, archiveUrl }} />)
      expect(screen.queryByRole('link', { name: /Internet Archive/ })).toBeNull()
    }
  )

  it('always lets the original group claim the name, in the client area', () => {
    render(<HoldingNotice page={unknown} />)
    expect(screen.getByRole('link', { name: 'Claim this name' })).toHaveAttribute(
      'href',
      siteConfig.supportedBy.hubUrl
    )
  })

  it('invites other charities only when the name is open to them', () => {
    const { rerender } = render(<HoldingNotice page={unknown} />)
    expect(screen.queryByText('Could your charity use it?')).toBeNull()
    rerender(<HoldingNotice page={known} />)
    expect(screen.getByRole('link', { name: 'Ask about this name' })).toHaveAttribute(
      'href',
      siteConfig.supportedBy.hubUrl
    )
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<HoldingNotice page={known} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

// The notice only adds. Whatever the template renders without it must still be
// there, unchanged, with it: the team section, the footer and every link.
describe('a home page with the holding notice', () => {
  const data = jest.requireMock('@/data/holding-page') as { holdingPage: HoldingPage | null }
  const renderHome = (page: HoldingPage | null) => {
    data.holdingPage = page
    const { container, unmount } = render(
      <>
        <RootPage />
        <Footer />
      </>
    )
    const html = container.innerHTML
    unmount()
    return html
  }

  afterEach(() => {
    data.holdingPage = null
  })

  it.each([
    ['nothing confirmed', unknown],
    ['everything confirmed', known],
  ])('still renders all of the plain page, with %s', (_case, page) => {
    const plain = renderHome(null)
    const { container: notice } = render(<HoldingNotice page={page} />)
    const held = renderHome(page)

    expect(plain).toContain('id="team"')
    expect(plain).toContain('<footer')
    expect(held).toContain(notice.innerHTML)
    expect(held.replace(notice.innerHTML, '')).toBe(plain)
  })
})
