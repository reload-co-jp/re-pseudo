"use client"

import { usePathname } from "next/navigation"
import { FC, useEffect } from "react"

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

type AdProps = Record<`data-${string}`, string> & {
  style?: React.CSSProperties
}

const AdSlot: FC<AdProps> = ({ style, ...data }) => {
  useEffect(() => {
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {}
  }, [])

  return (
    <ins
      className="adsbygoogle"
      data-ad-client="ca-pub-6542845006087970"
      {...data}
      style={{ display: "block", ...style }}
    />
  )
}

// 共通ディスプレイ: ページ遷移ごとに再マウントして広告を再読み込み
const DisplayAd: FC = () => {
  const pathname = usePathname()
  if (process.env.NODE_ENV !== "production") return null
  return (
    <AdSlot
      key={pathname}
      data-ad-format="auto"
      data-ad-slot="4829146611"
      data-full-width-responsive="true"
    />
  )
}

// 記事内広告
export const InArticleAd: FC = () => {
  const pathname = usePathname()
  if (process.env.NODE_ENV !== "production") return null
  return (
    <AdSlot
      key={pathname}
      data-ad-format="fluid"
      data-ad-layout="in-article"
      data-ad-slot="4625326006"
      style={{ textAlign: "center" }}
    />
  )
}

export default DisplayAd
