import React from 'react'
import ContactEmail from '@/components/policy/ContactEmail'
import { PENDING_TEXT, contactFormReasons, contactFormVisible, siteConfig } from '@/lib/site.config'
import EmailForm from './EmailForm'

/**
 * The contact form: a title, a list of reasons to write and the address, all
 * from src/lib/site.config.ts (`contactForm` and `contactEmail`). It opens the
 * visitor's own email app; there is no server behind it. Off until
 * `contactForm.show` is true, and it can be placed on any page.
 *
 * The address is always shown as text too, for visitors with no email app and
 * for when JavaScript is off. While it is still awaiting the charity
 * (`pending` lists 'email') the placeholder stands in for the form, and with
 * no address at all the section hides: see contactFormVisible().
 */
const ContactForm = () => {
  if (!contactFormVisible()) return null
  const address = siteConfig.contactEmail.trim()
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-[50px]">
      <div className="w-[90%] max-w-[640px] mx-auto">
        <h2
          id="contact-heading"
          className="mb-[30px] font-[400] text-[40px] lg:text-[48px] leading-tight text-center"
        >
          {siteConfig.contactForm?.title}
        </h2>
        {address ? (
          <div className="lato-font">
            <p className="mb-[24px] text-[18px] leading-[150%] break-words">
              Our email address is <ContactEmail className="text-[#2a6682] underline" />.
            </p>
            <EmailForm address={address} reasons={contactFormReasons()} />
          </div>
        ) : (
          <p className="text-center italic text-gray-600">{PENDING_TEXT}</p>
        )}
      </div>
    </section>
  )
}

export default ContactForm
