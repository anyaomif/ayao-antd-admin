import antDesign from './ant-design'
import ayaoAdminDesign from './gx-admin-design'
import gxDesign from './gx-design'
import gxProDesign from './gx-pro-design'

export function setupGlobCommon(app) {
  // design
  antDesign()
  // gx-design
  gxDesign(app)
  gxProDesign(app)
  ayaoAdminDesign(app)
}
