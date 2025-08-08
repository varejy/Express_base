import styled from "styled-components"
import theme from "./theme"

export interface Props {
	main?: boolean
}

export default styled.div<Props>`
	display: flex;

  align-items: center;

	height: ${({ main }) => main ? "18px" : "30px"};

	color: ${theme.colors.secondary};
	font-family: ${theme.font.l};
	font-style: normal;
	font-weight: 400;
	font-size: 14px;
	line-height: 18px;

	user-select: none;
`
