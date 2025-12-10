'use client'
import React from 'react'
import { UserButton, useUser } from '@clerk/nextjs'

const About = () => {
  // For Client Component 
  const { isSignedIn, user, isLoaded } = useUser();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    return <div>Sign in to view this page</div>;
  }
  return (
    <div>
      <h1>About Page</h1>
      <p>You Are Logged In As : {user.firstName}</p>
      <UserButton />
    </div>
  )
}

export default About