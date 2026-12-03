import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'pcvr4mby',
    dataset: 'production'
  },
  studioHost: 'lanhai-studio',
  deployment: {
    appId: 'fowu66x7mjnsmhj6js8lmt8o',
    autoUpdates: true,
  },
})
