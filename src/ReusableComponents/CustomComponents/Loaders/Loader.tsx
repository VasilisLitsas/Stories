export interface IProps {
  coverPage?: boolean;
}

export default function Loader(props: IProps) {
  return (
    <div
      className="k-loading-mask"
      style={{ position: props.coverPage ? 'fixed' : 'absolute' }}
    >
      <span className="k-loading-text"></span>
      <div className="k-loading-image" />
      <div className="k-loading-color" />
    </div>
  );
}
