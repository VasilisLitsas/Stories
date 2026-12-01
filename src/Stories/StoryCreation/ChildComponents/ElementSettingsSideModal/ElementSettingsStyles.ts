import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const StyledSettingsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 4px;

  & + & {
    border-top: 1px solid var(${EThemeVariables.BorderColor});
  }
`;

export const StyledSettingsSectionTitle = styled.h6`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(${EThemeVariables.HeadingsColor});
`;

export const StyledSettingsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

export const StyledFieldLabel = styled.div`
  margin-bottom: 4px;
  font-size: 12px;
  color: var(${EThemeVariables.LabelColor});
`;

export const StyledButtonGroup = styled.div`
  display: flex;
  gap: 8px;
`;
