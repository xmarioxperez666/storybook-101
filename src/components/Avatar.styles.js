import styled from "styled-components";
import { tokens } from "./tokens";

export const StyledAvatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${tokens.borderRadius.full};
  overflow: hidden;
  background-color: ${props => props.$backgroundColor};
  font-weight: ${tokens.fontWeights.bold};
  color: ${tokens.colors.neutral.white};
  flex-shrink: 0;

  ${props => {
    switch (props.$size) {
      case "sm":
        return `width: 32px; height: 32px; font-size: ${tokens.fontSizes.xs};`;
      case "lg":
        return `width: 64px; height: 64px; font-size: ${tokens.fontSizes.xl};`;
      case "md":
      default:
        return `width: 48px; height: 48px; font-size: ${tokens.fontSizes.md};`;
    }
  }}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .initials {
    text-transform: uppercase;
  }
`;
