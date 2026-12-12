import { MenuIcon } from './menu-icon'

export function Work(props) {
  return (
    <MenuIcon {...props}>
      <rect x="2.5" y="7.5" width="19" height="13.5" rx="2.5" />
      <path d="M8.5 7.5V5A1.5 1.5 0 0 1 10 3.5h4A1.5 1.5 0 0 1 15.5 5v2.5M2.5 12.5H8m8 0h5.5" />
      <path d="m12 9 1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2Z" fill="currentColor" stroke="none" />
    </MenuIcon>
  )
}
