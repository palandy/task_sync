'use client'
import { getImageProps } from 'next/image'
import { usePathname } from 'next/navigation'

function getBackgroundImage(srcSet = '') {
  const imageSet = srcSet
    .split(', ')
    .map((str) => {
      const [url, dpi] = str.split(' ')
      return `url("${url}") ${dpi}`
    })
    .join(', ')
  return `image-set(${imageSet})`
}

export default function BackgroundImage() {
  const pathname = usePathname()  
  let src = '';
  (pathname.includes('/home')) ? (src = 'home') : (src = 'letsstart')
  const common = { alt: "Task Sync", sizes: '100vw', height: 812, quality: 100 }
  const { props: { srcSet: desktop } } = getImageProps({
    ...common,
    width: 1923,
    loading: "eager",
    src: `/img/background/${src}-desktop1.png`,
  })
  const { props: { srcSet: mobile, ...rest } } = getImageProps({
    ...common,
    width: 375,
    loading: "eager",
    src: `/img/background/${src}-mobile1.png`,
  })

  return (
    <picture className='fixed w-[375px] h-[812px] min-[1920px]:w-[1923px]'>
      <source media="(min-width: 1920px)" srcSet={desktop} />
      <source media="(min-width: 375px)" srcSet={mobile} />
      <img {...rest} style={{ width: '100%', height: 'auto' }} />
    </picture>
  )
}