// Storybook's simulated pointer events do not set the browser's :hover state.
export const previewHover = (element: HTMLElement) => {
  element.dataset['previewHover'] = ''
}
