import React from 'react'
import type { HoldingPage } from '@/data/holding-page'
import { siteConfig } from '@/lib/site.config'

const CONFIRMING = "We're still confirming this."

/** Only an https link is ever rendered, so a bad value cannot ship a dead or unsafe one. */
function safeArchiveUrl(url: string): string {
  const trimmed = url.trim()
  return /^https:\/\/web\.archive\.org\/web\/\S+$/i.test(trimmed) ? trimmed : ''
}

function Request({
  title,
  text,
  include,
  action,
  primary,
}: {
  title: string
  text: string
  include: readonly string[]
  action: string
  primary: boolean
}) {
  return (
    <div
      className={`flex flex-col items-start border-2 p-6 md:p-7 ${
        primary ? 'border-[#2a6682]' : 'border-gray-300'
      }`}
    >
      <h3 className="font-serif-display text-[28px] font-[600] leading-tight">{title}</h3>
      <p className="mt-3">{text}</p>
      <ul className="mt-3 mb-6 list-disc pl-5">
        {include.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a
        href={siteConfig.supportedBy.hubUrl}
        className={`mt-auto inline-block border-2 border-[#2a6682] px-5 py-3 font-[600] ${
          primary ? 'bg-[#2a6682] text-white' : 'bg-white text-[#2a6682]'
        }`}
      >
        {action}
      </a>
    </div>
  )
}

/**
 * The notice above the home page of a domain that has no site (see
 * src/data/holding-page.ts). It only adds: the page below it, with its own
 * top-level heading, is the template's and stays whole.
 * The supporting organization's name and client-area link come from
 * `siteConfig.supportedBy`, like the footer's "Supported by" line.
 */
const HoldingNotice = ({ page }: { page: HoldingPage }) => {
  const { domain, openToOthers } = page
  const supporter = siteConfig.supportedBy.name
  const archiveUrl = safeArchiveUrl(page.archiveUrl)

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: 'Registered for', value: page.originalUser.trim() || CONFIRMING },
    { label: 'Date of application', value: page.appliedOn.trim() || CONFIRMING },
    { label: 'What it was used for', value: page.originalUse.trim() || CONFIRMING },
    { label: 'Site last seen working', value: page.lastSeenWorking.trim() || CONFIRMING },
    {
      label: 'Saved copy',
      value: archiveUrl ? (
        <a href={archiveUrl} className="text-[#2a6682] underline">
          See the old site in the Internet Archive
        </a>
      ) : (
        "We're looking for one in the Internet Archive."
      ),
    },
  ]

  return (
    <div className="aria-font text-[17px] leading-relaxed text-black">
      <div className="bg-[#2a6682] text-white">
        <div className="mx-auto max-w-[1080px] px-5 py-12 md:py-16">
          <p className="font-serif-display text-[24px] font-[600] break-words">{domain}</p>
          <h2 className="mt-4 font-serif-display text-[36px] md:text-[44px] font-[600] leading-tight">
            This web address is on hold
          </h2>
          <p className="mt-4 max-w-[640px] text-[19px]">
            There&apos;s no site at {domain} right now. {supporter}, a nonprofit that helps small
            charities get online, looks after the name.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1080px] px-5 pt-10">
        <dl className="border-t border-gray-300">
          {facts.map(({ label, value }) => (
            <div
              key={label}
              className="grid gap-x-6 gap-y-1 border-b border-gray-300 py-4 md:grid-cols-[230px_1fr]"
            >
              <dt className="font-[600] text-[#2a6682]">{label}</dt>
              <dd className="min-w-0 break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        id="ask"
        className={`mx-auto grid max-w-[1080px] gap-7 px-5 py-12 ${openToOthers ? 'md:grid-cols-2' : ''}`}
      >
        <Request
          primary
          title="Was this name yours?"
          text={`You come first. If your group still wants ${domain}, open a support ticket in ${supporter}'s client area. Please include:`}
          include={["Your group's legal name and EIN", 'Whether you still use the name for email']}
          action="Claim this name"
        />
        {openToOthers && (
          <Request
            primary={false}
            title="Could your charity use it?"
            text="Another charity can ask, but nothing moves until the original group has had time to answer. Asking doesn't reserve the name. Please include:"
            include={["Your charity's legal name and EIN", 'What you would use the name for']}
            action="Ask about this name"
          />
        )}
      </div>
    </div>
  )
}

export default HoldingNotice
