import React from "react";
import { usePageTitle } from "../../../ReusableMaterial/Context/pageTitleContext";

interface IProps {
  children: React.ReactNode;
  title: string;
}

export default function PageTitleHandler(props: IProps) {
  const { children, title } = props;
  const { setPageTitle } = usePageTitle();
  React.useEffect(() => {
    setPageTitle(title);
    document.title = `${title} - Pandora GUI`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [children]);
  return <>{children}</>;
}
