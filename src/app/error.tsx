 'use client'

interface ErrorProps {
  error?: Error
}

export default function Error({ error }: ErrorProps) {
  console.log(error)
  return <div>{error?.message || "Something went wrong"}</div>
}

