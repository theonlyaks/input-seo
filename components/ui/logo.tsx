import Link from 'next/link'
import Image from "next/image"

export default function Logo() {
  return (
    <Link href="/" className="block" aria-label="Cruip">
      <Image
        src="/images/logo.png"
        alt="Mailgo logo"
        width={50}
        height={50}
        priority
    />
    </Link>
  )
}
