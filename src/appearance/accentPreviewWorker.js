import { themeCss } from '../tokens/theme.js'

self.onmessage = ({ data }) => self.postMessage(themeCss(data))
