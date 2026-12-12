import { MenuIcon } from './menu-icon'

export function Info(props) {
  return (
    <MenuIcon {...props}>
      <path d="M6.5 10.5v2a5.5 5.5 0 0 0 11 0v-2" />
      <path
        d="m5 11 .8-5.2L9 6.5l1.7-4.1 2.7 3L17.9 4l-.1 3.2 2.4 3.8-4.5-1-3-2.3-2 2.5Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M3 21.5c1.25-2.65 3.5-4.15 6.25-4.6L12 19l2.75-2.1c2.75.45 5 1.95 6.25 4.6" />
    </MenuIcon>
  )
}
