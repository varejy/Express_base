import styled from "styled-components"

const Root = styled.div<Root.Props>`
    ${({visible}) =>
        visible
            ? ""
            : `
                pointer-events: none;

                visibility: hidden;

                z-index: -1000;
            `
    }
`

declare namespace Root {
    export interface Props {
        visible: boolean
    }
}

export default Root
