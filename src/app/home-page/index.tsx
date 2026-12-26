import React from 'react'
import HoldingNotice from '@/components/home-page/HoldingNotice'
import TheFreeForCharityTeam from '@/components/home-page/TheFreeForCharityTeam'
import { holdingPage } from '@/data/holding-page'

const index = () => {
  // A repository that only holds a domain shows the holding notice instead.
  return <div>{holdingPage ? <HoldingNotice page={holdingPage} /> : <TheFreeForCharityTeam />}</div>
}

export default index
