import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

export function WhatsAppIcon(props: Props) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M17.47 14.38c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35M12 21.8a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98.99-3.63-.23-.37A9.79 9.79 0 1 1 12 21.8m0-21.6A11.8 11.8 0 0 0 1.77 17.9L.1 24l6.25-1.64A11.8 11.8 0 1 0 12 .2" /></svg>;
}

export function PhoneIcon(props: Props) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d="m7 3 3 4-2 2a15 15 0 0 0 7 7l2-2 4 3v2a2 2 0 0 1-2 2C10.2 21 3 13.8 3 5a2 2 0 0 1 2-2z" /></svg>;
}

export function InstagramIcon(props: Props) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="#C13584" strokeWidth="1.8" aria-hidden="true" {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#C13584" stroke="none"/></svg>;
}

export function FacebookIcon(props: Props) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path fill="#0866FF" d="M24 12a12 12 0 1 0-13.875 11.854v-8.387H7.078V12h3.047V9.357c0-3.007 1.792-4.67 4.533-4.67 1.313 0 2.686.235 2.686.235v2.953h-1.513c-1.49 0-1.956.925-1.956 1.874V12h3.328l-.532 3.467h-2.796v8.387A12 12 0 0 0 24 12z"/></svg>;
}

export function LinkedInIcon(props: Props) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path fill="#0A66C2" d="M20.45 2H3.55C2.7 2 2 2.67 2 3.5v17c0 .83.7 1.5 1.55 1.5h16.9c.85 0 1.55-.67 1.55-1.5v-17c0-.83-.7-1.5-1.55-1.5z"/><path fill="white" d="M5 9h3v10H5zm1.5-4.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 9h2.9v1.37h.04A3.18 3.18 0 0 1 15.8 8.8c3.06 0 3.62 2.01 3.62 4.62V19h-3v-4.95c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.77 1.29-1.77 2.62V19h-3z"/></svg>;
}

export function MapIcon(props: Props) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}><path d="M20 10c0 5.2-8 11-8 11s-8-5.8-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
}
