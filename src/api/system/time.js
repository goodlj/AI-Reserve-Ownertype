import request from '@/utils/request'

// 查询时间段维护列表
export function listTime(query) {
  return request({
    url: '/system/time/list',
    method: 'get',
    params: query
  })
}

// 查询时间段维护详细
export function getTime(id) {
  return request({
    url: '/system/time/' + id,
    method: 'get'
  })
}

// 新增时间段维护
export function addTime(data) {
  return request({
    url: '/system/time',
    method: 'post',
    data: data
  })
}

// 修改时间段维护
export function updateTime(data) {
  return request({
    url: '/system/time',
    method: 'put',
    data: data
  })
}

// 删除时间段维护
export function delTime(id) {
  return request({
    url: '/system/time/' + id,
    method: 'delete'
  })
}
