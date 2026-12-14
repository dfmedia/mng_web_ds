export interface LoadingAnimationProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 'Newspaper pulse' (default): the 96px newspaper glyph, color/gray/300, pulsing once every 3s; message Noto Sans 18 / 140%, 24px below.
   *  'Spinner': the Spinner (48px, On light); message Noto Sans 16, 16px below. */
  type?: 'Newspaper pulse' | 'Spinner';
  /** The message under the animation (role="status"). Default 'Picking your stories'. Children work too; false hides it. */
  message?: React.ReactNode | false;
  /** Three bold dots after the message that fade in turn (2s cycle). Default true. */
  showDots?: boolean;
}
/** The loading animation with its message: wrapper aria-busy="true", message role="status", animation decorative. */
export declare function LoadingAnimation(props: LoadingAnimationProps): React.ReactElement;
