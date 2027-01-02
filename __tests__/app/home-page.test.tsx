import React from 'react'
import { render, screen, within } from '@testing-library/react'

// Mock TeamMemberCard since TheFreeForCharityTeam uses it
jest.mock('../../src/components/ui/TeamMemberCard', () => {
  return function MockTeamMemberCard({
    name,
    role,
  }: {
    name: string
    role: string
    linkedinUrl?: string
  }) {
    return (
      <div data-testid="team-member-card">
        <span>{name}</span>
        <span>{role}</span>
      </div>
    )
  }
})

import HomePage from '../../src/app/home-page'
import { PENDING_TEXT, isPending } from '../../src/lib/site.config'

describe('HomePage (app/home-page)', () => {
  it('should render without crashing', () => {
    render(<HomePage />)
  })

  it('should render TheFreeForCharityTeam component', () => {
    const { container } = render(<HomePage />)
    const section = within(container.querySelector<HTMLElement>('#team')!)
    // A roster the charity has not supplied yet renders a placeholder instead.
    // In the team section: a contact form with a pending email shows one too.
    if (isPending('team')) expect(section.getByText(PENDING_TEXT)).toBeInTheDocument()
    else expect(screen.getAllByTestId('team-member-card').length).toBeGreaterThan(0)
  })
})
