import styled from "styled-components";
import { tokens } from "./tokens";

export const StyledButton = styled.button`
  padding: ${tokens.spacing.sm} ${tokens.spacing.md};
  font-size: ${tokens.fontSizes.md};
  font-weight: ${tokens.fontWeights.bold};
  border: none;
  border-radius: ${tokens.borderRadius.md};
  cursor: pointer;
  transition: all ${tokens.transitions.normal};

  ${props =>
    props.$variant === "Primary"
      ? `
        background-color: ${tokens.colors.primary.main};
        color: ${tokens.colors.neutral.white};
        
        &:hover {
          background-color: ${tokens.colors.primary.hover};
        }
      `
      : `
        background-color: ${tokens.colors.secondary.main};
        color: ${tokens.colors.neutral.white};
        
        &:hover {
          background-color: ${tokens.colors.secondary.hover};
        }
      `}

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
