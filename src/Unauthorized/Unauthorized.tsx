import { useMsal } from '@azure/msal-react';
import { Colors } from '@xm-package-katana-ui/katana-theme';
import { ErrorPage } from '@xm-package-katana-ui/page-layout';

import packageJson from '../../package.json';
import { FullScreenCentered } from '../Styles/BlockElements/Divs/ReusableDivs';

const Unauthorized = () => {
  const { accounts, instance } = useMsal();
  const activeAccount = instance.getAccountByHomeId(accounts[0]?.homeAccountId);

  return (
    <FullScreenCentered>
      <ErrorPage
        errorType={'forbidden'}
        onButtonClick={() => {
          instance.logoutRedirect({
            account: activeAccount,
          });
        }}
        buttonText={'Sign Out'}
        errorMessage={'UNAUTHORIZED USER'}
      />
      <div style={{ position: 'absolute', bottom: 30, color: Colors.red90 }}>
        No roles assigned to this user for this environment
      </div>
      <div style={{ position: 'absolute', bottom: 10 }}>
        <small>Pandora GUI v{packageJson.version}</small>
      </div>
    </FullScreenCentered>
  );
};

export default Unauthorized;
