import styled, { createGlobalStyle } from "styled-components";
import { Flex, Float, TextBox, theme } from "../src";
import { Meta, StoryObj } from "@storybook/react";
import { FC } from "react";
import React from "react";

const Block = styled.div`
  width: 20px;
  height: 20px;
  background: gray;
`

const GlobalStyles = createGlobalStyle`
  html,
  body,
  #storybook-root {
    width: 100%;
    height: 100%;

    overflow: hidden;
  }
`

const Root = styled.div`
	display: flex;

	width: 100%;
	height: 100%;

	& > * {
		flex: 1 0 0%;
	}
`

const ScrollContainer = styled.div`
	width: 100%;
	height: 100%;

	box-sizing: border-box;

	padding: 20px;
`

const ScrollBar = styled.div`
	width: 100%;
	height: 100%;

	box-sizing: border-box;

	overflow: auto;

	${theme.scrollbar}
`

const ScrollContent = styled.div`
	width: 100%;

	box-sizing: border-box;
`

const ContainerRoot = styled.div`
	display: flex;

	flex-direction: column;
	flex-wrap: nowrap;

	align-items: center;
	justify-content: center;

	gap: 40px;

	width: 100%;
	height: 100%;
`

const TrackerRoot = styled.div`
	width: 100px;
	height: 50px;

	padding: 10px;

	background: red;
`

const FloatRoot = styled.div`
	width: 50px;
	height: 75px;

	background: green;
`

const meta: Meta<typeof Float> = {
    title: 'Layout/Float',
    component: Float,
    parameters: {
        sourceLink: 'https://unpkg.com/leaflet@1.0.1/dist/leaflet.css'
    },
};
  
export default meta;

type Story = StoryObj<typeof Float>;

export const Default: Story = {
    render: (args) => <Template {...args} />,
};

const Template: FC<Float.Props> = ({ ...args }) => (
    <>
		<GlobalStyles />
		<Root>
			<ScrollContainer>
				<ScrollBar>
					<ScrollContent>
						<Float.Container id="root">
							<ContainerRoot>
								{
									Array(100).fill(null).map((_, index) => (
										<Float.Tracker key={index} id={`root-${index}`}>
											<TrackerRoot>
												<TextBox.TextBox />
											</TrackerRoot>
										</Float.Tracker>
									))
								}
							</ContainerRoot>
						</Float.Container>
					</ScrollContent>
				</ScrollBar>
			</ScrollContainer>
		</Root>
		{
			Array(100).fill(null).map((_, index) => (
				<Float
					trackerId={`root-${index}`}
					containerId='root'
					offset={({ tracker, float }) => {
						if (!tracker || !float)
							return { x: 0, y: 0 }
						
						const trackerSize = tracker.getSize()
						const floatSize = float.getSize()

						return {
							x: (Number(trackerSize.width) - Number(floatSize.width)) / 2 * (1 + Math.sin(index / 5)),
							y: 30,
						}
					}}
				>
					<FloatRoot />
				</Float>
			))
		}
	</>
)
