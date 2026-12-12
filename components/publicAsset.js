export default function publicAsset(src) {
  return src?.startsWith('/') && !src.startsWith('//')
    ? (process.env.NEXT_PUBLIC_BASE_PATH || '') + src
    : src
}
