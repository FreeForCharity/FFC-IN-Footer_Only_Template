import React from 'react'
import { render } from '@testing-library/react'
import DonationPolicy from '../../src/app/donation-policy/page'
import type { HoldingPage } from '../../src/data/holding-page'
import { siteConfig } from '../../src/lib/site.config'

jest.mock('@/data/holding-page', () => ({ holdingPage: null }))
const data = jest.requireMock('@/data/holding-page') as { holdingPage: HoldingPage | null }

const page: HoldingPage = {
  domain: 'example.org',
  originalUser: '',
  appliedOn: '',
  originalUse: '',
  lastSeenWorking: '',
  archiveUrl: '',
  openToOthers: false,
}

function policyText(label: string, holdingPage: HoldingPage | null) {
  const config = siteConfig as { taxStatusLabel: string }
  const before = config.taxStatusLabel
  config.taxStatusLabel = label
  data.holdingPage = holdingPage
  try {
    return render(<DonationPolicy />).container.textContent
  } finally {
    config.taxStatusLabel = before
    data.holdingPage = null
  }
}

describe('Donation policy tax status', () => {
  it('claims 501(c)(3) status only when the label is set', () => {
    expect(policyText('a US 501c3 Non Profit', null)).toContain('is a qualified 501(c)(3)')
    expect(policyText('a US 501c3 Non Profit', page)).toContain('is a qualified 501(c)(3)')
  })

  it("says recognition has not come yet on a charity's own site without the label", () => {
    expect(policyText('', null)).toContain('has not yet received IRS recognition')
  })

  it('claims neither way on a holding page without the label', () => {
    const text = policyText('', page)
    expect(text).toContain('has not confirmed')
    expect(text).not.toContain('is a qualified 501(c)(3)')
    expect(text).not.toContain('has not yet received IRS recognition')
  })
})
