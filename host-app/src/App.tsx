import React, { Suspense } from 'react'

const Header = React.lazy(() => import('remote_app/Header'))

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Header />
      <div>
        Host 
      </div>
    </Suspense>
  )
}