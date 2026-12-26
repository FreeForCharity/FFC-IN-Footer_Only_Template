/**
 * Holding page: a notice above the home page of a domain that has no site.
 *
 * Leave this `null` on a charity's own site; the page then has no notice. Set
 * it on a repository that only holds a domain: the notice says who the domain
 * was registered for and how its original group, or another charity, can ask
 * for it. Everything else the template shows stays exactly as it is.
 *
 * Every value is public. Write only what is confirmed and leave the rest empty:
 * an empty `originalUser`, `appliedOn`, `originalUse`, `lastSeenWorking` or `archiveUrl` is
 * shown as still being confirmed, never guessed. Never write that a group has
 * closed or lost its tax status, and never name or give contact details of the
 * person who registered the domain.
 */
export type HoldingPage = {
  /** The bare domain, e.g. `example.org`. */
  domain: string
  /** The group's public name and town. '' while it is not confirmed. */
  originalUser: string
  /**
   * Month and year the group applied to the supporting organization, from its
   * own records. '' while it is not confirmed. The date only: nothing else from
   * an application is public.
   */
  appliedOn: string
  /** One line on what the domain was used for. '' while it is not confirmed. */
  originalUse: string
  /** Month and year the group's own site was last seen working, or ''. */
  lastSeenWorking: string
  /**
   * https URL of ONE saved copy in the Internet Archive that a person has
   * opened and seen to be the group's own content, or ''. Later copies can
   * show spam, a parking page or another owner.
   */
  archiveUrl: string
  /**
   * Whether other charities may ask for the domain. Keep it false while the
   * domain still carries mail, or when the name fits only one group.
   */
  openToOthers: boolean
}

export const holdingPage: HoldingPage | null = {
  domain: 'sample-domain.org',
  originalUser: 'Sample Group Name, also known as Sample Other Name, in Sample Town',
  appliedOn: 'Sample Month 2020',
  originalUse: '',
  lastSeenWorking: '',
  archiveUrl: '',
  openToOthers: true,
}
