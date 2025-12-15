import request from '@/utils/request'

// 查询预约管理列表
export function listQuality(query) {
  return request({
    url: '/system/purchase/selectQualityList',
    method: 'get',
    params: query
  })
}
//质检提交
export function uploadQuality(data) {
  return request({
    url: '/api/image/uploadImage',
    method: 'post',
    data: data
  })
}
//质检提交确认、取消
// export function uploadQualityconfirm(data,dataUrl) {
//   const query=dataUrl.confirm?'?confirm=true':'?confirm=false'
//   return request({
//     url: '/api/image/uploadImage'+query,
//     method: 'post',
//     data: data
//   })
// }
//WMS质检图片查询
// export function listImage(query) {
//   return request({
//     url: '/api/image/imageList',
//     method: 'get',
//     params: query
//   })
// }
export function listImage(query) {
  return request({
    url: '/api/image/imageWmsList',
    method: 'get',
    params: query
  })
}
//本地质检图片删除
// export function delImage(data) {
//   return request({
//     url: '/api/image/deleteImage',
//     method: 'post',
//     data: data
//   })
// }
export function delImage(data) {
  return request({
    url: '/api/image/deleteWmsImage',
    method: 'post',
    data: data
  })
}
//本地质检查看
export function listLocalImage(query) {
  return request({
    url: '/api/image/imageLocalList',
    method: 'get',
    params: query
  })
}
//本地质检删除
export function delLocalImage(data) {
  return request({
    url: '/api/image/deleteLocalImage',
    method: 'post',
    data: data
  })
}
//质检明细备注
export function addDescription(data) {
  return request({
    url: '/system/purchase/description',
    method: 'post',
    data: data
  })
}
//标记上传状态
// export function checkupStatus(data) {
//   return request({
//     url: '/system/purchase/checkUpStatus',
//     method: 'post',
//     data: data
//   })
// }
//审单报表查询
export function reviewDoclist(data) {
  return request({
    url: '/system/purchase/sdReportCount',
    method: 'post',
    data: data
  })
}