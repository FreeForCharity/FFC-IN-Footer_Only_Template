import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import HoldingNotice from '../../src/components/home-page/HoldingNotice'
import type { HoldingPage } from '../../src/data/holding-page'
import { siteConfig } from '../../src/lib/site.config'

expect.extend(toHaveNoViolations)

const unknown: HoldingPage = {
  domain: 'example.org',
  originalUser: '',
  originalUse: '',
  lastSeenWorking: '',
  archiveUrl: '',
  openToOthers: false,
}

const known: HoldingPage = {
  domain: 'example.org',
  originalUser: 'Example Pantry, in Springfield, Ohio',
  originalUse: 'The food pantry’s opening hours and news',
  lastSeenWorking: 'March 2024',
  archiveUrl: 'https://web.archive.org/web/20240301000000/https://example.org/',
  openToOthers: true,
}

describe('HoldingNotice', () => {
  it('names the domain under one top-level heading', () => {
    render(<HoldingNotice page={unknown} />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByText('example.org')).toBeInTheDocument()
  })

  it('says a missing fact is being confirmed instead of leaving a gap', () => {
    render(<HoldingNotice page={unknown} />)
    expect(screen.getAllByText("We're still confirming this.")).toHaveLength(3)
    expect(screen.getByText("We're looking for one in the Internet Archive.")).toBeInTheDocument()
  })

  it('shows each confirmed fact and links the saved copy', () => {
    render(<HoldingNotice page={known} />)
    expect(screen.getByText(known.originalUser)).toBeInTheDocument()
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
