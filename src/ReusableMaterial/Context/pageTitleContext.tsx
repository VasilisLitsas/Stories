import * as React from 'react';

interface IProviderProps {
  children: React.ReactNode;
}

interface IPageTitleContext {
  pageTitle: string;
  setPageTitle: React.Dispatch<React.SetStateAction<string>>;
}

const PageTitleContext = React.createContext<IPageTitleContext | undefined>(
  undefined,
);

function PageTitleProvider({ children }: IProviderProps) {
  const [pageTitle, setPageTitle] = React.useState('');
  const value = { pageTitle, setPageTitle };

  return (
    <PageTitleContext.Provider value={value}>
      {children}
    </PageTitleContext.Provider>
  );
}

function usePageTitle(): IPageTitleContext {
  const context = React.useContext(PageTitleContext);
  if (context === undefined) {
    throw new Error('usePageTitle must be used within a PageTitleProvider');
  }
  return context;
}

export { PageTitleProvider, usePageTitle };
