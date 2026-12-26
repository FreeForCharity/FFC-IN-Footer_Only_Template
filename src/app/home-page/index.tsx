import React from 'react'
import HoldingNotice from '@/components/home-page/HoldingNotice'
import TheFreeForCharityTeam from '@/components/home-page/TheFreeForCharityTeam'
import { holdingPage } from '@/data/holding-page'

const index = () => {
  return (
    <div>
      {/* A repository that only holds a domain adds a notice above the usual page. */}
      {holdingPage && <HoldingNotice page={holdingPage} />}
      <TheFreeForCharityTeam />
    </div>
  )
}

export default index
