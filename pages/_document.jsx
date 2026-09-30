import { Html, Head, Main, NextScript } from 'next/document';
export default function Document(props) {
  return <Html lang={props.__NEXT_DATA__.locale || 'fr'}><Head><meta name="theme-color" content="#090b0a" /></Head><body><Main /><NextScript /></body></Html>;
}
