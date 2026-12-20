declare module "*.png"
declare module "*.jpg"
declare module "*.mp4"
declare module "url:*.png" {
  const url: string
  export default url
}
declare module "url:*.jpg" {
  const url: string
  export default url
}
declare module "url:*.mp4" {
  const url: string
  export default url
}

interface Elem
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  name?: string
  readonly?: boolean
  class?: string
  [propName: string]: any
}
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: Elem
  }
}
interface HTMLElement {
  webkitRequestFullscreen?: () => Promise<void>
}
