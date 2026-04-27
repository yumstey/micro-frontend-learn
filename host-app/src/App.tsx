import React, { Suspense } from 'react'

const Header = React.lazy(() => import('remote_app/Header'))
const RegisterForm = React.lazy(() => import('remote_app/Form'))

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Header />
      <div>
        <RegisterForm /> 
      </div>
    </Suspense>
  )
}